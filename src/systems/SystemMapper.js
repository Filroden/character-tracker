/**
 * Routes raw system keys to native system localisation strings.
 */

import { dnd5eDictionary } from "./dnd5e.js";
import { pf2eDictionary } from "./pf2e.js";
import { rmuDictionary } from "./rmu.js";

/**
 * A flat registry mapping native Foundry system IDs to their specific dictionaries.
 *
 * Each dictionary maps a flattened data path to the language key that names it. The value is either
 * one language key, or a list of them in order of preference for a label that the system has renamed
 * between releases.
 *
 * A path may use "*" in place of one segment to describe a field that many entries share, such as
 * `system.skills.*.value` for the proficiency of every skill. The label then includes the name of the
 * entry it belongs to (see #labelFromPattern).
 */
const SUPPORTED_SYSTEMS = {
    dnd5e: dnd5eDictionary,
    pf2e: pf2eDictionary,
    rmu: rmuDictionary,
};

/** Stands for any one segment in a dictionary path. */
const WILDCARD = "*";

/** Index of the first segment a wildcard can replace. Every path starts with "system", which is fixed. */
const FIRST_WILDCARD_INDEX = 1;

/** Matches a placeholder in a system's own text, such as the "{name}" in "{name} Proficiency". */
const PLACEHOLDER = /\{[^{}]+\}/g;

/** Matches a colon at the end of a form label, with any space around it. */
const TRAILING_COLON = /\s*:\s*$/;

/** Joins an entry's name and a field's label when the system has no text that combines them. */
const NAMED_FIELD_KEY = "character-tracker.system.namedField";

export class SystemMapper {
    static #dictionary = {};

    /**
     * Initialises the mapper based on the active Foundry system.
     * Executed during the Foundry 'ready' phase.
     */
    static initialize() {
        const systemId = game.system.id;

        // Natively assigns the correct dictionary, or an empty object if unsupported
        SystemMapper.#dictionary = SUPPORTED_SYSTEMS[systemId] || {};
    }

    /**
     * Translates a raw system key into a human-readable, localised string.
     * Employs hierarchical fallback (e.g., checks 'a.b.c', then 'a.b', then 'a').
     * @param {string} rawKey - The flat dot-notation key.
     * @returns {string} - The localised string, or the raw key if no dictionary entry exists.
     */
    static translate(rawKey) {
        let searchKey = rawKey;

        while (searchKey !== "") {
            const label = SystemMapper.#labelForPath(searchKey);
            if (label) return label;

            // Find the last dot to step one level up the hierarchy
            const lastDotIndex = searchKey.lastIndexOf(".");

            // If no dots remain, we have exhausted the hierarchy
            if (lastDotIndex === -1) break;

            searchKey = searchKey.substring(0, lastDotIndex);
        }

        return rawKey;
    }

    /**
     * Finds the label for one data path, without looking at its parents.
     * Patterns are tried before the exact path. When both match, the exact entry holds only the name
     * (for example, "Athletics" for `system.customModifiers.athletics`), and the pattern turns that
     * name into the full label ("Athletics: Modifiers").
     * @param {string} path - The data path to look up.
     * @returns {string|undefined} - The localised label, or undefined if the dictionary has none.
     */
    static #labelForPath(path) {
        return SystemMapper.#labelFromPattern(path) ?? SystemMapper.#localizePath(path);
    }

    /**
     * Builds a label from a wildcard entry, such as "Acrobatics Proficiency" for
     * `system.skills.acr.value`. Each segment is replaced by the wildcard in turn until the result is
     * a dictionary entry.
     * @param {string} path - The data path to look up.
     * @returns {string|undefined} - The localised label, or undefined if no pattern matches.
     */
    static #labelFromPattern(path) {
        const segments = path.split(".");

        for (let index = FIRST_WILDCARD_INDEX; index < segments.length; index++) {
            const fieldLabel = SystemMapper.#localizePath(segments.with(index, WILDCARD).join("."));
            if (fieldLabel) return SystemMapper.#addName(fieldLabel, SystemMapper.#nameForEntry(segments.slice(0, index + 1)));
        }

        return undefined;
    }

    /**
     * Returns the name of the entry that a wildcard stands for, such as "Acrobatics" for
     * `system.skills.acr`. Entries added by other modules or by the GM (such as a homebrew skill) are
     * not in the dictionary, so their stored key is used instead.
     * @param {Array<string>} segments - The path segments, ending with the entry's own key.
     * @returns {string}
     */
    static #nameForEntry(segments) {
        return SystemMapper.#localizePath(segments.join(".")) ?? segments.at(-1);
    }

    /**
     * Adds an entry's name to a field's label. Text with a placeholder is the system's own wording for
     * the two together (such as "{name} Proficiency"), so the name goes where the system puts it. The
     * placeholder's own name varies ("{name}", "{ability}"), so any placeholder is accepted.
     * @param {string} fieldLabel - The localised label of the field.
     * @param {string} name - The entry's name.
     * @returns {string} - For example "Acrobatics Proficiency" or "1st Level: Spell Slots".
     */
    static #addName(fieldLabel, name) {
        const combined = fieldLabel.replaceAll(PLACEHOLDER, () => name);
        return combined === fieldLabel ? game.i18n.format(NAMED_FIELD_KEY, { name, field: fieldLabel }) : combined;
    }

    /**
     * Localises the dictionary entry for one exact path or pattern. Some systems only have a label
     * written for a form, with a colon at the end (such as "Age:"). The log adds its own colon before
     * the value, so a trailing one is removed.
     * @param {string} path - The data path or pattern.
     * @returns {string|undefined} - The localised text, or undefined if there is no usable entry.
     */
    static #localizePath(path) {
        const languageKey = SystemMapper.#findLanguageKey(path);
        return languageKey ? game.i18n.localize(languageKey).replace(TRAILING_COLON, "") : undefined;
    }

    /**
     * Finds the language key for one exact data path or pattern.
     * Only keys that the running system provides are returned. Localising a missing key gives back the
     * key itself, so without this check a label renamed by a system update would appear in the log as
     * text such as "DND5E.DamRes". Skipping it lets `translate` move on to the parent path instead.
     * `game.i18n.has` also accepts keys that only exist in English, so a partly translated language
     * still gets a label.
     * @param {string} path - The data path to look up.
     * @returns {string|undefined} - The first usable language key, or undefined if there is none.
     */
    static #findLanguageKey(path) {
        const candidates = [SystemMapper.#dictionary[path] ?? []].flat();

        return candidates.find((languageKey) => game.i18n.has(languageKey));
    }
}
