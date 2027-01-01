/**
 * Dictionary mapping for the Rolemaster Unified (RMU) system.
 *
 * Actor, item and active effect paths share this one list, because a logged key does not say which
 * kind of document it came from. A path used by several document types therefore needs a label that is
 * right for all of them (for example, `system.cost` is a price on equipment and a development point
 * cost on a talent, so it is labelled "Cost").
 *
 * Many of the system's table headings contain HTML (such as "Max<br>Tier"), which would appear as text
 * in the log. Where no plain version exists, this module's own language keys are used instead.
 */

export const rmuDictionary = {
    // Player
    "system.player.name": "RMU.NameHeader.PlayerPlaceholder",
    "system.player.campaign": "RMU.NameHeader.CampaignPlaceholder",

    // Health & Power
    "system.health.hp": "rmu.health.hp",
    "system.health.power": "rmu.health.power",
    "system.health.innatePower": "RMU.Vitals.InnatePP",

    // Experience & Progression
    "system.experience.level": "RMU.Terms.Level",
    "system.experience.xp": "RMU.Terms.XP",
    "system.experience.carryOverDP": "RMU.Terms.BankedDP",
    "system.powerLevel": "RMU.Terms.PowerLevel",
    "system.realm": "RMU.Terms.Realm",

    // Defense, movement and coins
    "system.defense": "RMU.Terms.APGroupDefense",
    "system.defense.dodge": "RMU.Terms.Dodge",
    "system.defense.dodgeSkill": "RMU.Terms.Dodge",
    "system.defense.block": "RMU.Terms.Block",
    "system.defense.parryPercent": "RMU.Terms.Parry",
    "system.defense.parryUsageRef": "RMU.Terms.Parry",
    "system.defense.parryNext": "RMU.Terms.Parry",
    "system.activeMovementName": "RMU.Settings.MovementTracking.Short",
    "system.coinSource": "RMU.MissingCoins.Label",
    "system.coinStowed": "RMU.MissingCoins.Label",

    // Appearance
    "system.appearance.sex": "RMU.Terms.Sex",
    "system.appearance.age": "RMU.Terms.AgeColon",
    "system.appearance.weight": "RMU.Terms.Weight",
    "system.appearance.height": "RMU.Terms.Height",
    "system.appearance.skin": "RMU.Terms.SkinColon",
    "system.appearance.hair": "RMU.Terms.HairColon",
    "system.appearance.eyes": "RMU.Terms.EyesColon",
    "system.appearance.voice": "RMU.Terms.VoiceColon",
    "system.appearance.size": "RMU.Terms.Size",
    "system.appearance.combatZoneFactor": "RMU.Terms.CombatZoneScaleFactor",

    // Identity
    "system.identity.gender": "RMU.Terms.GenderColon",
    "system.identity.faith": "RMU.Terms.FaithColon",
    "system.identity.deity": "RMU.Terms.Deity",
    "system.identity.bio": "RMU.Terms.BiographyLabel",
    "system.identity.personality": "RMU.Terms.PersonalityLabel",

    // Core Stats
    "system.stats.Ag": "rmu.statsName.Ag",
    "system.stats.Co": "rmu.statsName.Co",
    "system.stats.Em": "rmu.statsName.Em",
    "system.stats.In": "rmu.statsName.In",
    "system.stats.Me": "rmu.statsName.Me",
    "system.stats.Pr": "rmu.statsName.Pr",
    "system.stats.Qu": "rmu.statsName.Qu",
    "system.stats.Re": "rmu.statsName.Re",
    "system.stats.SD": "rmu.statsName.SD",
    "system.stats.St": "rmu.statsName.St",

    /* ---------- Items ---------- */

    // Shared by most items
    "system.description": "RMU.Terms.Description",
    "system.notes": "RMU.Terms.NotesLabel",
    "system.category": "RMU.Terms.Category",
    "system.type": "RMU.Terms.Type",
    "system.equipped": "RMU.Terms.EquippedHeader",
    "system.quantity": "RMU.CommonItem.Quantity",
    "system.cost": "RMU.CommonItem.Cost",
    "system.weight": "RMU.CommonItem.Weight",
    "system.overrideWeight": "RMU.CommonItem.Weight",
    "system.weightUnit": "character-tracker.system.weightUnit",
    "system.length": "RMU.Terms.ItemLengthLabel",
    "system.overrideLength": "RMU.Terms.ItemLengthLabel",
    "system.itemSize": "RMU.Terms.ItemSizeLabel",
    "system.size": "RMU.Terms.Size",
    "system.location": "RMU.ArmorLocations.Label",
    "system.material": "RMU.Materials.material",
    "system.craftsmanship": "RMU.CraftsmanshipModifiers.Label",
    "system.productionTime": "RMU.Terms.ItemProductionTimeLabel",
    "system.strength": "RMU.Terms.ItemStrengthLabel",
    "system.damage": "RMU.Terms.ItemCurrentDamagePenaltyLabel",
    "system.broken": "RMU.Terms.BrokenLabel",
    "system.quality": "RMU.Terms.QualityLabel",
    "system.magical": "RMU.Terms.MagicalLabel",
    "system.magic": "RMU.Terms.EnchantmentsTab",

    // Equipment and containers
    "system.contains": "RMU.Terms.ContainerContentsWeight",
    "system.isContainer": "RMU.InventoryTreatment.Container",
    "system.treatment": "RMU.EquipmentSheet.Treatment",
    "system.worn": "RMU.Enchantment.PossessionShort.worn",

    // Weapons, armor and shields
    "system.usages": "RMU.Terms.UsagesTab",
    "system.fumble": "RMU.Terms.FumbleLabel",
    "system.AT": "RMU.ArmorTypes.Label",
    "system.fit": "RMU.Terms.ArmorFitPenaltyLabel",
    "system.fit.height": "RMU.Terms.FittedHeightLabel",
    "system.fit.weight": "RMU.Terms.FittedWeightLabel",
    "system.density": "RMU.Terms.DensityLabel",
    "system.shieldType": "RMU.ShieldTypes.Label",
    "system.shieldDB": "RMU.Conditions.AddTarget.DB.shield",
    "system.shieldMaxAttacksBlocked": "RMU.ShieldTypes.MaxBlocks",
    "system.shieldConstruction": "RMU.Terms.ConstructionLabel",

    // Coins and herbs
    "system.exchange": "RMU.CoinSheet.ExchangeRate",
    "system.biome": "RMU.Encounter.Field.Biome",
    "system.season": "RMU.HerbSheet.SeasonOfHerbLabel",
    "system.findDifficulty": "RMU.HerbSheet.FindDifficultyLabel",
    "system.form": "RMU.HerbSheet.FormOfHerbLabel",
    "system.prep": "RMU.HerbSheet.PrepOfHerbLabel",
    "system.addictionFactor": "RMU.HerbSheet.AddictionFactorLabel",

    // Skills. `editRanks` holds the ranks from when the sheet was unlocked, so an edit can be undone
    "system.ranks": "RMU.Dialogs.ChangeProfessionDialog.Ranks",
    "system.editRanks": "character-tracker.system.ranksBeforeEdit",
    "system.cultureRanks": "character-tracker.system.cultureRanks",
    "system.levelUpRanks": "character-tracker.system.levelUpRanks",
    "system.rankHistory": "character-tracker.system.rankHistory",
    "system.otherBonus": "RMU.SkillBase.OtherBonus",
    "system.specialization": "RMU.Terms.Specialization",
    "system.trainingGroup": "RMU.Terms.TrainingGroup",
    "system.stat": "RMU.Terms.Stat",
    "system.favorite": "character-tracker.system.favorite",

    // Talents, fighting styles and fighting abilities. `af` marks the ones the system applies itself
    "system.modifiers": "RMU.Terms.Modifiers",
    "system.skills": "RMU.Terms.Skills",
    "system.skill": "RMU.Terms.Skill",
    "system.attack": "RMU.Terms.AttackLabel",
    "system.af": "RMU.Terms.Automation",
    "system.tier": "character-tracker.system.tier",
    "system.maxTier": "RMU.Dialogs.PickPackageTalentDialog.MaxTiers",
    "system.levelUpTier": "character-tracker.system.levelUpTiers",
    "system.levelUpDPCost": "RMU.Terms.DPCost",
    "system.discount": "RMU.Terms.CostModifier",
    "system.rankCost": "RMU.FightingAbilitySheet.RankCost",
    "system.prerequisites": "RMU.Dialogs.PickStyleAbilityDialog.Prerequisites",
    "system.requirements": "RMU.FightingStyleSheet.Prerequisites",

    // Races and creatures
    "system.stats": "RMU.Terms.StatBonuses",
    "system.statBonuses": "RMU.Terms.StatBonuses",
    "system.resistance": "RMU.Terms.Resistance",
    "system.bonusDP": "RMU.Terms.BonusDP",
    "system.health.baseHits": "RMU.Terms.BaseHits",
    "system.health.endurance": "RMU.Terms.EnduranceLabel",
    "system.health.recovery": "RMU.Race.RecoveryRate",
    "system.archetype": "RMU.Terms.Archetype",
    "system.profession": "RMU.Terms.Profession",
    "system.professionalSkills": "RMU.CharacterCreation.ProfessionalSkills.Title",
    "system.realms": "RMU.Enchantment.ScopeRealms",
    "system.creatureType": "RMU.Slaying.CreatureType",
    "system.creatureCategory": "RMU.Slaying.CreatureCategory",
    "system.creatureVariety": "RMU.Slaying.CreatureVariety",
    "system.treasure": "RMU.Creature.TreasureLabelColon",
    "system.encounter": "RMU.Encounter.Header",
    "system.encounter.frequency": "RMU.Creature.FrequencyLabelColon",

    /* ---------- Active effects ---------- */

    "system.value": "RMU.Conditions.AddEffectValue",
    "system.sustainedValue": "RMU.Conditions.AddEffectValue",
    "system.penalty": "RMU.Conditions.PenaltyLabel",
    "system.rounds": "RMU.Duration.Rounds",
    "system.effect": "RMU.Terms.Effect",
    "system.delayEffect": "RMU.Terms.AdrenalDelayed",
    "system.radius": "RMU.Trap.Radius",
    "system.auraRadius": "RMU.Trap.Radius",
    "system.skillCategory": "RMU.Terms.Category",
    "system.skillName": "RMU.Terms.Skill",
    "system.spellList": "RMU.Terms.SpellListLabel",
    "system.targets": "RMU.Terms.Targets",

    // Injuries
    "system.woundHits": "RMU.Effects.Hits",
    "system.woundStun": "RMU.Effects.Stun",
    "system.woundStagger": "TYPES.ActiveEffect.staggered",
    "system.woundFatigue": "RMU.Effects.Fatigue",
    "system.woundGrapple": "RMU.Attacks.Grapple",
    "system.permanentPenalty": "RMU.Conditions.PermanentPenaltyLabel",
    "system.recoveryRounds": "RMU.InjuryRecovery.RecoveryTimeLabel",
    "system.treatedRecoveryUnit": "RMU.InjuryRecovery.RecoveryTimeLabel",
    "system.permanentRecoveryRounds": "RMU.InjuryRecovery.RecoveryTimeLabel",
    "system.permanentRecoveryUnit": "RMU.InjuryRecovery.RecoveryTimeLabel",
    "system.medicineTreatment": "RMU.InjuryRecovery.TreatLegend",
    "system.herbalismTreatment": "TYPES.ActiveEffect.herbalism",
    "system.daysUntreated": "RMU.InjuryRecovery.DaysUntreatedLabel",
};
