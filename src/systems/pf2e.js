/**
 * Dictionary mapping for the Pathfinder Second Edition (pf2e) system.
 *
 * Covers the stored fields of the 8.x releases (Foundry v14).
 *
 * Two things about this system shape the list:
 * - Many things that other systems keep on the character are items here. Conditions (such as Wounded),
 *   effects, coins, lore skills and spellcasting entries (with their spell slots) are all items, so a
 *   large share of play shows up as item changes.
 * - Most totals are calculated and never stored. Only stored values can be logged, which is why there
 *   are no entries for a character's armour class or saving throw modifiers.
 *
 * Actor and item paths share this one list, because a logged key does not say which kind of document
 * it came from. A path used by several document types therefore needs a label that is right for all
 * of them (for example, `system.level` is labelled "Level" for spells, feats and equipment alike).
 *
 * A "*" stands for any one skill or other entry, so that each field is described once. The label then
 * includes the name from that entry, so `system.skills.arcana.rank` is labelled "Arcana: Proficiency"
 * (see SystemMapper).
 *
 * Only the most useful level of each path is listed. Anything deeper falls back to its parent, so
 * `system.price.value.gp` is labelled "Price" and the full path is shown beside it.
 *
 * The few labels that the system has no suitable text for use this module's own language keys.
 */

export const pf2eDictionary = {
    /* ---------- Actors ---------- */

    // Attributes (player characters store these as boosts, other creatures as modifiers)
    "system.abilities.str": "PF2E.AbilityStr",
    "system.abilities.dex": "PF2E.AbilityDex",
    "system.abilities.con": "PF2E.AbilityCon",
    "system.abilities.int": "PF2E.AbilityInt",
    "system.abilities.wis": "PF2E.AbilityWis",
    "system.abilities.cha": "PF2E.AbilityCha",
    "system.build.attributes": "PF2E.Actor.Character.Attribute.Boosts",
    "system.build.attributes.apex": "PF2E.Actor.Character.Attribute.Apex",
    "system.build.attributes.manual": "PF2E.Actor.Character.AttributeBuilder.InputMethod.Title",
    "system.details.keyability": "PF2E.Actor.Character.Attribute.Key",

    // Hit points and defences
    "system.attributes.hp": "PF2E.HitPointsHeader",
    "system.attributes.hp.value": "PF2E.CurrentHitPointsShortLabel",
    "system.attributes.hp.max": "PF2E.MaxHitPointsShortLabel",
    "system.attributes.hp.temp": "PF2E.TempHitPointsShortLabel",
    "system.attributes.hp.details": "PF2E.HitPointsDetailsLabel",
    "system.attributes.hp.sp": "PF2E.StaminaPointsHeader",
    "system.attributes.ac": "PF2E.ArmorClassLabel",
    "system.attributes.hardness": "PF2E.HardnessLabel",
    "system.attributes.allSaves": "PF2E.AllSavesLabel",
    "system.attributes.speed": "PF2E.Actor.Speed.Label",
    "system.attributes.immunities": "PF2E.ImmunitiesLabel",
    "system.attributes.weaknesses": "PF2E.WeaknessesLabel",
    "system.attributes.resistances": "PF2E.ResistancesLabel",
    "system.saves": "PF2E.SavesHeader",
    "system.saves.fortitude": "PF2E.SavesFortitude",
    "system.saves.reflex": "PF2E.SavesReflex",
    "system.saves.will": "PF2E.SavesWill",
    "system.initiative": "PF2E.InitiativeLabel",
    "system.perception": "PF2E.PerceptionLabel",
    "system.perception.senses": "PF2E.Senses",

    // Points and other resources
    "system.resources": "PF2E.Actor.Resources",
    "system.resources.heroPoints": "PF2E.Actor.Resource.HeroPoints",
    "system.resources.mythicPoints": "PF2E.Actor.Resource.MythicPoints",
    "system.resources.focus": "PF2E.Actor.Resource.Focus",
    "system.resources.resolve": "PF2E.Actor.Resource.Resolve",
    "system.resources.crafting.infusedReagents": "PF2E.CraftingTab.Alchemical.InfusedReagents",
    "system.crafting.formulas": "PF2E.FormulaKnownTitle",
    "system.exploration": "PF2E.TravelSpeed.ExplorationActivity",

    // Skills (lore skills are items)
    "system.skills": "PF2E.SkillsLabel",
    "system.skills.acrobatics": "PF2E.Skill.Acrobatics",
    "system.skills.arcana": "PF2E.Skill.Arcana",
    "system.skills.athletics": "PF2E.Skill.Athletics",
    "system.skills.crafting": "PF2E.Skill.Crafting",
    "system.skills.deception": "PF2E.Skill.Deception",
    "system.skills.diplomacy": "PF2E.Skill.Diplomacy",
    "system.skills.intimidation": "PF2E.Skill.Intimidation",
    "system.skills.medicine": "PF2E.Skill.Medicine",
    "system.skills.nature": "PF2E.Skill.Nature",
    "system.skills.occultism": "PF2E.Skill.Occultism",
    "system.skills.performance": "PF2E.Skill.Performance",
    "system.skills.religion": "PF2E.Skill.Religion",
    "system.skills.society": "PF2E.Skill.Society",
    "system.skills.stealth": "PF2E.Skill.Stealth",
    "system.skills.survival": "PF2E.Skill.Survival",
    "system.skills.thievery": "PF2E.Skill.Thievery",
    "system.skills.*.rank": "PF2E.ProficiencyLabel",

    // Custom modifiers are stored by the statistic they change. The named entries are the statistics
    // players most often change, and any other one is named by its stored key.
    "system.customModifiers": "PF2E.ModifiersTitle",
    "system.customModifiers.*": "PF2E.ModifiersTitle",
    "system.customModifiers.ac": "PF2E.ArmorClassLabel",
    "system.customModifiers.perception": "PF2E.PerceptionLabel",
    "system.customModifiers.fortitude": "PF2E.SavesFortitude",
    "system.customModifiers.reflex": "PF2E.SavesReflex",
    "system.customModifiers.will": "PF2E.SavesWill",
    "system.customModifiers.acrobatics": "PF2E.Skill.Acrobatics",
    "system.customModifiers.arcana": "PF2E.Skill.Arcana",
    "system.customModifiers.athletics": "PF2E.Skill.Athletics",
    "system.customModifiers.crafting": "PF2E.Skill.Crafting",
    "system.customModifiers.deception": "PF2E.Skill.Deception",
    "system.customModifiers.diplomacy": "PF2E.Skill.Diplomacy",
    "system.customModifiers.intimidation": "PF2E.Skill.Intimidation",
    "system.customModifiers.medicine": "PF2E.Skill.Medicine",
    "system.customModifiers.nature": "PF2E.Skill.Nature",
    "system.customModifiers.occultism": "PF2E.Skill.Occultism",
    "system.customModifiers.performance": "PF2E.Skill.Performance",
    "system.customModifiers.religion": "PF2E.Skill.Religion",
    "system.customModifiers.society": "PF2E.Skill.Society",
    "system.customModifiers.stealth": "PF2E.Skill.Stealth",
    "system.customModifiers.survival": "PF2E.Skill.Survival",
    "system.customModifiers.thievery": "PF2E.Skill.Thievery",

    // Weapon and armour proficiencies
    "system.proficiencies": "PF2E.Item.Feat.Subfeatures.Proficiencies.Label",
    "system.proficiencies.attacks": "PF2E.Actor.Character.Proficiency.Attack.Title",

    // Details
    "system.details": "PF2E.Details",
    "system.details.level": "PF2E.LevelLabel",
    "system.details.xp": "PF2E.Encounter.XP",
    "system.details.languages": "PF2E.Actor.Creature.Language.Plural",
    "system.details.age": "PF2E.Age",
    "system.details.height": "PF2E.Height",
    "system.details.weight": "PF2E.Weight",
    "system.details.gender": "PF2E.GenderPronoun",
    "system.details.ethnicity": "PF2E.Ethnicity",
    "system.details.nationality": "PF2E.Nationality",
    "system.details.alliance": "PF2E.Actor.Creature.Configure.Alliance.Label",
    "system.details.description": "PF2E.TabDescriptionLabel",
    "system.details.publicNotes": "PF2E.NPC.PublicNotes",

    // Biography
    "system.details.biography": "PF2E.Biography",
    "system.details.biography.appearance": "PF2E.BiographyAppearance",
    "system.details.biography.backstory": "PF2E.BiographyBackStory",
    "system.details.biography.birthPlace": "PF2E.BiographyBirthPlace",
    "system.details.biography.attitude": "PF2E.BiographyAttitude",
    "system.details.biography.beliefs": "PF2E.BiographyBeliefs",
    "system.details.biography.edicts": "PF2E.BiographyEdicts",
    "system.details.biography.anathema": "PF2E.BiographyAnathema",
    "system.details.biography.likes": "PF2E.BiographyLikes",
    "system.details.biography.dislikes": "PF2E.BiographyDislikes",
    "system.details.biography.catchphrases": "PF2E.BiographyCatchphrases",
    "system.details.biography.campaignNotes": "PF2E.BiographyCampaignNotes",
    "system.details.biography.allies": "PF2E.BiographyAllies",
    "system.details.biography.enemies": "PF2E.BiographyEnemies",
    "system.details.biography.organizations": "PF2E.BiographyOrganizations",

    // Pathfinder Society organised play
    "system.pfs.playerNumber": "PF2E.PFS.OrganizedPlayNumber",
    "system.pfs.characterNumber": "PF2E.PFS.CharacterNumber",
    "system.pfs.levelBump": "PF2E.PFS.LevelBump",
    "system.pfs.currentFaction": "PF2E.PFS.CurrentFaction",
    "system.pfs.reputation": "PF2E.PFS.Reputation",

    // Familiars
    "system.master": "PF2E.Familiar.Master",

    /* ---------- Items ---------- */

    // Shared by most items
    "system.description": "PF2E.TabDescriptionLabel",
    "system.description.gm": "PF2E.Item.GMNotes.Title",
    "system.rules": "PF2E.Item.Rules.Tab",
    "system.slug": "PF2E.Slug",
    "system.publication": "PF2E.Publication.Label",
    "system.level": "PF2E.LevelLabel",
    "system.category": "PF2E.Category",
    "system.group": "PF2E.WeaponGroupLabel",
    "system.traits": "PF2E.TraitsLabel",
    "system.traits.rarity": "PF2E.Rarity",
    "system.traits.size": "PF2E.Size",
    "system.traits.otherTags": "PF2E.Item.OtherTags.Label",
    "system.traits.traditions": "PF2E.SpellTraditionsLabel",

    // Physical items
    "system.quantity": "PF2E.QuantityLabel",
    "system.price": "PF2E.PriceLabel",
    "system.size": "PF2E.Size",
    "system.usage": "PF2E.Usage",
    "system.usage.canBeAmmo": "PF2E.Item.Weapon.CanBeAmmo.Label",
    "system.equipped.carryType": "character-tracker.system.carryType",
    "system.equipped.inSlot": "character-tracker.system.carryType",
    "system.equipped.handsHeld": "PF2E.Item.Weapon.HandsLabel",
    "system.equipped.invested": "PF2E.InvestedLabel",
    "system.hp": "PF2E.HitPointsHeader",
    "system.hp.value": "PF2E.CurrentHitPointsShortLabel",
    "system.hp.max": "PF2E.MaxHitPointsShortLabel",
    "system.hardness": "PF2E.HardnessLabel",
    "system.material": "PF2E.PreciousMaterialLabel",
    "system.material.grade": "PF2E.PreciousMaterialGradeLabel",
    "system.identification": "PF2E.ItemMystification",
    "system.grade": "PF2E.Item.Physical.FIELDS.grade.label",
    "system.bulk": "PF2E.Item.Physical.Bulk.Label",
    "system.bulk.heldOrStowed": "PF2E.Item.Physical.Bulk.HeldOrStowed",
    "system.bulk.capacity": "PF2E.Item.Container.Bulk.Capacity",
    "system.bulk.ignored": "PF2E.Item.Container.Bulk.Ignored",
    "system.containerId": "TYPES.Item.backpack",
    "system.stowing": "PF2E.Item.Container.Stowing",

    // Weapons, ammunition and consumables
    "system.damage": "PF2E.DamageLabel",
    "system.damage.dice": "PF2E.Item.Weapon.Damage.DiceNumber",
    "system.splashDamage": "PF2E.TraitSplash",
    "system.damageRolls": "PF2E.DamageLabel",
    "system.bonus": "PF2E.WeaponBonusAttackLabel",
    "system.reload": "PF2E.WeaponReloadLabel",
    "system.ammo": "PF2E.Item.Consumable.Category.ammo",
    "system.ammo.capacity": "PF2E.Item.Weapon.FIELDS.ammo.capacity.label",
    "system.expend": "PF2E.Item.Weapon.FIELDS.expend.label",
    "system.range": "PF2E.Actor.Creature.Sense.RangeLabel",
    "system.craftableAs": "PF2E.Item.Ammo.FIELDS.craftableAs.label",
    "system.uses": "PF2E.Item.Consumable.Uses.Label",
    "system.uses.autoDestroy": "PF2E.Item.Consumable.Uses.AutoDestroy",
    "system.spell": "PF2E.Item.Consumable.Spell.Label",

    // Armour, shields and runes
    "system.acBonus": "PF2E.ArmorArmorLabel",
    "system.dexCap": "PF2E.ArmorDexLabel",
    "system.checkPenalty": "PF2E.ArmorCheckLabel",
    "system.speedPenalty": "PF2E.ArmorSpeedLabel",
    "system.strength": "PF2E.ArmorStrengthLabel",
    "system.runes": "PF2E.Item.Physical.MaterialRunes.Label",
    "system.runes.potency": "PF2E.PotencyRuneLabel",
    "system.runes.striking": "PF2E.StrikingRuneLabel",
    "system.runes.resilient": "PF2E.Item.Armor.Rune.Resilient.Label",
    "system.runes.reinforcing": "PF2E.Item.Shield.Rune.Reinforcing.Label",

    // Conditions, effects and afflictions
    "system.value": "PF2E.ValueLabel",
    "system.badge": "PF2E.ValueLabel",
    "system.persistent": "PF2E.ConditionTypePersistent",
    "system.duration": "PF2E.Time.Duration",
    "system.duration.expiry": "PF2E.Item.Effect.Expiry.ExpiresOn",
    "system.duration.sustained": "PF2E.Item.Spell.Sustained.Label",
    "system.unidentified": "PF2E.Item.Effect.Unidentified",
    "system.tokenIcon": "PF2E.Item.Effect.ShowTokenIcon",
    "system.status.stage": "PF2E.Item.Affliction.StageLabel",
    "system.status.onset": "PF2E.Item.Affliction.OnsetActive",
    "system.onset": "PF2E.Item.Affliction.OnsetLabel",
    "system.save": "PF2E.Item.Affliction.SaveLabel",

    // Spells
    "system.area": "PF2E.Area.Label",
    "system.target": "PF2E.SpellTargetLabel",
    "system.time": "PF2E.CastLabel",
    "system.cost": "PF2E.Item.Spell.Cost",
    "system.defense": "PF2E.Item.Spell.Defense.Label",
    "system.requirements": "PF2E.SpellRequirementsLabel",
    "system.heightening": "PF2E.Item.Spell.Heightening",
    "system.overlays": "PF2E.Item.Spell.Variants.LabelPlural",
    "system.ritual": "PF2E.Item.Spell.Ritual.Label",
    "system.location.uses": "PF2E.SpellUsesLabel",
    "system.location.heightenedLevel": "PF2E.SpellLevelLabel",
    "system.location.autoHeightenLevel": "PF2E.SpellcastingSettings.AutoHeightenLabel",

    // Spellcasting entries
    "system.slots": "character-tracker.system.spellSlots",
    "system.slots.*.value": "character-tracker.system.spellSlots",
    "system.slots.*.max": "character-tracker.system.spellSlots",
    "system.slots.*.prepared": "character-tracker.system.spellSlots",
    "system.slots.slot0": "PF2E.Actor.Creature.Spellcasting.Cantrips",
    "system.slots.slot1": "PF2E.Rank1",
    "system.slots.slot2": "PF2E.Rank2",
    "system.slots.slot3": "PF2E.Rank3",
    "system.slots.slot4": "PF2E.Rank4",
    "system.slots.slot5": "PF2E.Rank5",
    "system.slots.slot6": "PF2E.Rank6",
    "system.slots.slot7": "PF2E.Rank7",
    "system.slots.slot8": "PF2E.Rank8",
    "system.slots.slot9": "PF2E.Rank9",
    "system.slots.slot10": "PF2E.Rank10",
    "system.ability": "PF2E.AbilityTitle",
    "system.spelldc": "PF2E.Actor.Creature.Spellcasting.DC",
    "system.tradition": "PF2E.MagicTraditionLabel",
    "system.prepared": "PF2E.SpellcastingTypeLabel",
    "system.proficiency": "PF2E.ProficiencyLabel",
    "system.autoHeightenLevel": "PF2E.SpellcastingSettings.AutoHeightenLabel",

    // Lore skills
    "system.proficient": "PF2E.ProficiencyLabel",
    "system.mod": "PF2E.ModifierTitle",

    // Actions and feats
    "system.actionType": "PF2E.ActionActionTypeLabel",
    "system.actions": "PF2E.ActionActionsLabel",
    "system.frequency": "PF2E.Frequency.Label",
    "system.prerequisites": "PF2E.FeatPrereqLabel",
    "system.deathNote": "PF2E.Item.Ability.FIELDS.deathNote.label",
    "system.selfEffect": "PF2E.Item.Ability.FIELDS.selfEffect.label",
    "system.subfeatures": "PF2E.Item.Feat.Subfeatures.Label",
    "system.maxTakable": "PF2E.Item.Feat.TakeMultiple.Label",
    "system.onlyLevel1": "PF2E.Item.Feat.OnlyLevel1",

    // Ancestries, backgrounds, classes and deities
    "system.boosts": "PF2E.Actor.Character.Attribute.Boosts",
    "system.flaws": "PF2E.AbilityFlaw",
    "system.hands": "PF2E.Item.Ancestry.FIELDS.hands.label",
    "system.reach": "PF2E.Item.Ancestry.FIELDS.reach.label",
    "system.speed": "PF2E.Item.Ancestry.FIELDS.speed.label",
    "system.vision": "PF2E.Item.Ancestry.Vision.Label",
    "system.languages": "PF2E.Actor.Creature.Language.Plural",
    "system.additionalLanguages": "PF2E.LanguagesAdditional",
    "system.trainedSkills": "PF2E.TrainedSkillsLabel",
    "system.keyAbility": "PF2E.Actor.Character.Attribute.Key",
    "system.attacks": "PF2E.Actor.Character.Proficiency.Attack.Title",
    "system.defenses": "PF2E.Actor.Character.Proficiency.Defense.Title",
    "system.savingThrows": "PF2E.Actor.Character.Proficiency.SavingThrow.Title",
    "system.savingThrows.fortitude": "PF2E.SavesFortitude",
    "system.savingThrows.reflex": "PF2E.SavesReflex",
    "system.savingThrows.will": "PF2E.SavesWill",
    "system.spellcasting": "PF2E.Item.Class.FIELDS.spellcasting.label",
    "system.domains": "PF2E.Item.Deity.Domains.Primary",
    "system.domains.alternate": "PF2E.Item.Deity.Domains.Alternate.Label",
    "system.font": "PF2E.Item.Deity.DivineFont.Label",
    "system.sanctification": "PF2E.Item.Deity.Sanctification.Label",
    "system.skill": "PF2E.Item.Deity.DivineSkill.Label",
    "system.attribute": "PF2E.Item.Deity.DivineAttribute.Label",
    "system.weapons": "PF2E.Item.Deity.FavoredWeapons.Label",
    "system.spells": "PF2E.Item.Deity.ClericSpells.Label",
};
