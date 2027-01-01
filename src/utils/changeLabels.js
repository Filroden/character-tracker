/**
 * Turns the raw data keys stored on log entries into readable labels.
 *
 * Log entries always store raw keys (such as "system.attributes.hp.value"), so that the log does not
 * depend on the language or system version in use when a change was made. Labels are only added when
 * an entry is shown. The audit log window and the text export both use these functions, so the same
 * change is described with the same label in both places.
 */

import { SystemMapper } from "../systems/SystemMapper.js";
import { CHANGE_SEPARATOR, VALUE_ARROW, defaultChangeLabel, formatChange } from "./logFormatting.js";

/** The stored action name of a change to the character's own data. */
export const DATA_MODIFIED_ACTION = "Data Modified";

/**
 * Translates a raw system key, appending the raw key in brackets only if a translation was
 * successfully found. Non-system keys are returned unchanged.
 * @param {string} rawKey - The flattened key.
 * @returns {string}
 */
function translateKey(rawKey) {
    if (!rawKey.startsWith("system.")) return rawKey;

    const translatedKey = SystemMapper.translate(rawKey);
    return translatedKey === rawKey ? rawKey : `${translatedKey} (${rawKey})`;
}

/**
 * Returns the display label for a change key: the translated label for system keys, otherwise the
 * fixed label for special keys (such as "Name"). A special key can also be a system path (such as
 * "system.changes"), so the fixed label is used for any system key the dictionary does not cover.
 * @param {string} key - The flattened key.
 * @returns {string}
 */
export function labelForKey(key) {
    const translatedLabel = translateKey(key);
    return translatedLabel === key ? defaultChangeLabel({ key }) : translatedLabel;
}

/**
 * Formats one structured change record with its translated label.
 * @param {object} change - A structured change record (see logFormatting.js).
 * @returns {string} - For example "Strength (system.stats.St): 50 ➔ 55".
 */
function formatLabelledChange(change) {
    return formatChange(change, labelForKey(change.key));
}

/**
 * Builds display parts by parsing a legacy "key ➔ value | key ➔ value" detail string.
 * @param {string} detail - The stored detail string.
 * @returns {Array<{name: string, text: string, label: string, value: string}>}
 */
export function partsFromLegacyDetail(detail) {
    return detail.split(CHANGE_SEPARATOR).map((part) => {
        const [rawKey, val] = part.split(VALUE_ARROW);

        // Parts without an arrow (such as "Token Settings Modified") are their own label
        if (val === undefined) return { name: part, text: part, label: part, value: "" };

        const label = translateKey(rawKey);
        return { name: label, text: `${label}${VALUE_ARROW}${val}`, label, value: `${VALUE_ARROW.trimStart()}${val}` };
    });
}

/**
 * Rebuilds the detail line of an item or effect entry with translated labels.
 * The stored line starts with the document's type and name, such as "Weapon (Longsword)". That
 * opening part must stay first and unchanged, because the categorical view reads the group's name
 * from it (see #resolveItemName and #resolveEffectName in AuditLogApp.js).
 * Entries without change records (added, removed, or recorded before structured changes existed)
 * keep their stored line.
 * @param {object} log - The stored log entry.
 * @returns {string} - The detail line to display.
 */
function translateEntityDetail(log) {
    if (!Array.isArray(log.changes)) return log.detail;

    const [context] = log.detail.split(CHANGE_SEPARATOR);
    return [context, ...log.changes.map(formatLabelledChange)].join(CHANGE_SEPARATOR);
}

/**
 * Rebuilds the detail line of any log entry with translated labels, without changing the entry.
 * @param {object} log - The stored log entry.
 * @returns {string} - The detail line to display.
 */
export function translateDetail(log) {
    if (log.action !== DATA_MODIFIED_ACTION) return translateEntityDetail(log);
    if (Array.isArray(log.changes)) return log.changes.map(formatLabelledChange).join(CHANGE_SEPARATOR);

    // Entries recorded before structured changes existed only carry the joined detail string
    return partsFromLegacyDetail(log.detail)
        .map((part) => part.text)
        .join(CHANGE_SEPARATOR);
}
