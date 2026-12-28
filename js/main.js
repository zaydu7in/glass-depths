"use strict";

const introScreen = document.getElementById("intro-screen");
const expeditionScreen = document.getElementById("expedition-screen");
const expeditionTitle = document.getElementById("expedition-title");
const startButton = document.getElementById("start-expedition");
const searchButton = document.getElementById("search-vase");
const resetButton = document.getElementById("reset-expedition");
const resetPersistentProgressButton = document.getElementById("reset-persistent-progress");
const persistentResetConfirmation = document.getElementById("persistent-reset-confirmation");
const persistentResetTitle = document.getElementById("persistent-reset-title");
const confirmPersistentResetButton = document.getElementById("confirm-persistent-reset");
const cancelPersistentResetButton = document.getElementById("cancel-persistent-reset");
const exportSaveButton = document.getElementById("export-save");
const importSaveButton = document.getElementById("import-save");
const importSaveFileInput = document.getElementById("import-save-file");
const restButton = document.getElementById("rest");
const repairButton = document.getElementById("repair-tool");
const sortInventoryButton = document.getElementById("sort-inventory");
const rarityFilter = document.getElementById("rarity-filter");
const vaseCount = document.getElementById("vase-count");
const energyCount = document.getElementById("energy-count");
const maxEnergyCount = document.getElementById("max-energy-count");
const toolName = document.getElementById("tool-name");
const toolDurability = document.getElementById("tool-durability");
const vaseInventory = document.getElementById("vase-inventory");
const inventoryEmptyState = document.getElementById("inventory-empty-state");
const vaseCatalog = document.getElementById("vase-catalog");
const shardCount = document.getElementById("shard-count");
const coinCount = document.getElementById("coin-count");
const attemptCount = document.getElementById("attempt-count");
const searchFeedback = document.getElementById("search-feedback");
const searchProgress = document.getElementById("search-progress");
const actionHint = document.getElementById("action-hint");
const expeditionJournal = document.getElementById("expedition-journal");
const journalEmptyState = document.getElementById("journal-empty");
const vaseDetails = document.getElementById("vase-details");
const vaseDetailsTitle = document.getElementById("vase-details-title");
const vaseDetailsText = document.getElementById("vase-details-text");
const closeVaseDetailsButton = document.getElementById("close-vase-details");
const sellVaseButton = document.getElementById("sell-vase");
const rareSaleConfirmation = document.getElementById("rare-sale-confirmation");
const confirmRareSaleButton = document.getElementById("confirm-rare-sale");
const cancelRareSaleButton = document.getElementById("cancel-rare-sale");
const openShopButton = document.getElementById("open-shop");
const shopView = document.getElementById("shop-view");
const shopTitle = document.getElementById("shop-title");
const shopCoinCount = document.getElementById("shop-coin-count");
const closeShopButton = document.getElementById("close-shop");
const upgradeEnergyButton = document.getElementById("upgrade-energy");
const upgradeVaseChanceButton = document.getElementById("upgrade-vase-chance");
const upgradeSearchSpeedButton = document.getElementById("upgrade-search-speed");
const energyUpgradeSummary = document.getElementById("energy-upgrade-summary");
const vaseChanceUpgradeSummary = document.getElementById("vase-chance-upgrade-summary");
const searchSpeedUpgradeSummary = document.getElementById("search-speed-upgrade-summary");
const selectedLocationName = document.getElementById("selected-location");
const locationButtons = document.querySelectorAll("[data-location]");
const unlockMistyGalleryButton = document.getElementById("unlock-misty-gallery");

const SAVE_KEY = "glass-depths-save";
const SAVE_VERSION = 1;

const STARTING_TOOL = {
  name: "Шахтёрская кирка",
  durability: 6,
};
const STARTING_ENERGY = 10;
const ENERGY_CAPACITY_INCREASE = 4;
const VASE_CHANCE_INCREASE = 0.1;
const MAX_VASE_FIND_CHANCE = 0.9;
const ECONOMY = {
  vaseTypeSalePrices: {
    "Шарообразная стеклянная ваза": 1,
    "Цилиндрическая стеклянная ваза": 2,
    "Каплевидная стеклянная ваза": 3,
  },
  raritySaleBonuses: { common: 0, uncommon: 1, rare: 3 },
  upgrades: {
    energy: { baseCost: 3, costIncrease: 2 },
    vaseChance: { baseCost: 4, costIncrease: 2 },
    searchSpeed: { baseCost: 5, costIncrease: 3 },
  },
};
const UPGRADE_MAX_LEVEL = 2;
const SEARCH_DURATION_REDUCTION = 100;
const MIN_SEARCH_DURATION = 150;
const SEARCH_DURATION = 300;
const SEARCH_ENERGY_COST = 2;
const REST_ENERGY_RECOVERY = 4;
const REST_DURATION = 300;
const TOOL_REPAIR_COST = 3;
const STARTING_VASE_FIND_CHANCE = 0.7;
const SHARD_FIND_CHANCE = 0.15;
const VASE_RARITIES = [
  { id: "common", weight: 0.7 },
  { id: "uncommon", weight: 0.25 },
  { id: "rare", weight: 0.05 },
];

const VASE_RARITY_LABELS = {
  common: "обычная",
  uncommon: "необычная",
  rare: "редкая",
};

const RARITY_SORT_ORDER = {
  rare: 0,
  uncommon: 1,
  common: 2,
};

const VASE_TYPE_DESCRIPTIONS = {
  "Шарообразная стеклянная ваза": "Округлая ваза с мягкими линиями, созданная для устойчивости в глубине шахты.",
  "Цилиндрическая стеклянная ваза": "Высокая ваза с ровными стенками, в которой свет отражается длинными полосами.",
  "Каплевидная стеклянная ваза": "Ваза с плавно сужающимся верхом, похожая на застывшую стеклянную каплю.",
};

const VASE_TYPES = [
  "Шарообразная стеклянная ваза",
  "Цилиндрическая стеклянная ваза",
  "Каплевидная стеклянная ваза",
];

const EXPEDITION_LOCATIONS = {
  "crystal-shaft": "Кристальная шахта",
  "misty-gallery": "Туманная галерея",
};
const DEFAULT_LOCATION = "crystal-shaft";
const MISTY_GALLERY_UNLOCK_COST = 6;
const MAX_JOURNAL_ENTRIES = 20;
const LOCATION_FIND_TABLES = {
  "crystal-shaft": {
    vaseChanceBonus: 0,
    shardChance: 0.15,
    vaseTypes: VASE_TYPES,
  },
  "misty-gallery": {
    vaseChanceBonus: -0.1,
    shardChance: 0.25,
    vaseTypes: [
      "Цилиндрическая стеклянная ваза",
      "Каплевидная стеклянная ваза",
    ],
  },
};

const foundVases = [];
let energy = STARTING_ENERGY;
let maxEnergy = STARTING_ENERGY;
let energyCapacityLevel = 0;
let vaseChanceLevel = 0;
let vaseFindChance = STARTING_VASE_FIND_CHANCE;
let searchSpeedLevel = 0;
let searchDuration = SEARCH_DURATION;
let currentToolDurability = STARTING_TOOL.durability;
let foundShards = 0;
let coins = 0;
let searchAttempts = 0;
let activeActionTimer = null;
let isInventorySortedByRarity = false;
let lastSelectedVaseButton = null;
let selectedVase = null;
let selectedRarity = "all";
let selectedLocation = DEFAULT_LOCATION;
let isMistyGalleryUnlocked = false;
const recentSearchResults = [];

function isNumberInRange(value, minimum, maximum) {
  return typeof value === "number"
    && Number.isFinite(value)
    && value >= minimum
    && value <= maximum;
}

function isWholeNumberInRange(value, minimum, maximum) {
  return Number.isSafeInteger(value) && value >= minimum && value <= maximum;
}

function isValidSavedVase(vase) {
  return typeof vase === "object"
    && vase !== null
    && VASE_TYPES.includes(vase.type)
    && Object.hasOwn(VASE_RARITY_LABELS, vase.rarity);
}

function validateSavedState(savedState) {
  if (
    typeof savedState !== "object"
    || savedState === null
    || Array.isArray(savedState)
    || savedState.version !== SAVE_VERSION
    || !Array.isArray(savedState.foundVases)
    || !savedState.foundVases.every(isValidSavedVase)
    || (savedState.selectedLocation !== undefined
      && !Object.hasOwn(EXPEDITION_LOCATIONS, savedState.selectedLocation))
    || (savedState.isMistyGalleryUnlocked !== undefined
      && typeof savedState.isMistyGalleryUnlocked !== "boolean")
    || (savedState.recentSearchResults !== undefined
      && (!Array.isArray(savedState.recentSearchResults)
        || savedState.recentSearchResults.length > MAX_JOURNAL_ENTRIES
        || !savedState.recentSearchResults.every((entry) => typeof entry === "string")))
    || !isWholeNumberInRange(savedState.energyCapacityLevel, 0, UPGRADE_MAX_LEVEL)
    || !isWholeNumberInRange(savedState.vaseChanceLevel, 0, UPGRADE_MAX_LEVEL)
    || !isWholeNumberInRange(savedState.searchSpeedLevel, 0, UPGRADE_MAX_LEVEL)
    || !isWholeNumberInRange(savedState.currentToolDurability, 0, STARTING_TOOL.durability)
    || !isWholeNumberInRange(savedState.foundShards, 0, Number.MAX_SAFE_INTEGER)
    || !isWholeNumberInRange(savedState.coins, 0, Number.MAX_SAFE_INTEGER)
    || !isWholeNumberInRange(savedState.searchAttempts, 0, Number.MAX_SAFE_INTEGER)
  ) {
    return null;
  }

  const expectedMaxEnergy = STARTING_ENERGY
    + savedState.energyCapacityLevel * ENERGY_CAPACITY_INCREASE;
  const expectedVaseFindChance = Math.min(
    MAX_VASE_FIND_CHANCE,
    STARTING_VASE_FIND_CHANCE + savedState.vaseChanceLevel * VASE_CHANCE_INCREASE,
  );
  const expectedSearchDuration = Math.max(
    MIN_SEARCH_DURATION,
    SEARCH_DURATION - savedState.searchSpeedLevel * SEARCH_DURATION_REDUCTION,
  );

  if (
    savedState.maxEnergy !== expectedMaxEnergy
    || !isNumberInRange(savedState.energy, 0, expectedMaxEnergy)
    || savedState.vaseFindChance !== expectedVaseFindChance
    || savedState.searchDuration !== expectedSearchDuration
  ) {
    return null;
  }

  return savedState;
}

function showStorageProblem(message) {
  searchFeedback.textContent = message;
}

function renderJournal() {
  expeditionJournal.replaceChildren();
  journalEmptyState.hidden = recentSearchResults.length > 0;
  for (const entry of recentSearchResults) {
    const item = document.createElement("li");
    item.textContent = entry;
    expeditionJournal.append(item);
  }
}

function addJournalEntry(entry) {
  recentSearchResults.unshift(entry);
  recentSearchResults.length = Math.min(recentSearchResults.length, MAX_JOURNAL_ENTRIES);
  renderJournal();
}

function renderLocation() {
  selectedLocationName.textContent = EXPEDITION_LOCATIONS[selectedLocation];
  for (const button of locationButtons) {
    const isMistyGallery = button.dataset.location === "misty-gallery";
    const isSelected = button.dataset.location === selectedLocation;
    button.setAttribute("aria-pressed", String(isSelected));
    button.disabled = activeActionTimer !== null || (isMistyGallery && !isMistyGalleryUnlocked);
    button.textContent = isMistyGallery && !isMistyGalleryUnlocked
      ? "Туманная галерея (закрыта)"
      : EXPEDITION_LOCATIONS[button.dataset.location];
  }

  unlockMistyGalleryButton.hidden = isMistyGalleryUnlocked;
  unlockMistyGalleryButton.disabled = activeActionTimer !== null || coins < MISTY_GALLERY_UNLOCK_COST;
}

function applySavedState(savedState) {
  clearTimeout(activeActionTimer);
  activeActionTimer = null;
  searchProgress.hidden = true;
  searchProgress.textContent = "Идёт поиск…";
  foundVases.splice(0, foundVases.length, ...savedState.foundVases);
  energy = savedState.energy;
  maxEnergy = savedState.maxEnergy;
  currentToolDurability = savedState.currentToolDurability;
  foundShards = savedState.foundShards;
  coins = savedState.coins;
  searchAttempts = savedState.searchAttempts;
  energyCapacityLevel = savedState.energyCapacityLevel;
  vaseChanceLevel = savedState.vaseChanceLevel;
  searchSpeedLevel = savedState.searchSpeedLevel;
  vaseFindChance = savedState.vaseFindChance;
  searchDuration = savedState.searchDuration;
  selectedLocation = savedState.selectedLocation ?? DEFAULT_LOCATION;
  isMistyGalleryUnlocked = savedState.isMistyGalleryUnlocked ?? false;
  if (selectedLocation === "misty-gallery" && !isMistyGalleryUnlocked) {
    selectedLocation = DEFAULT_LOCATION;
  }
  recentSearchResults.splice(0, recentSearchResults.length, ...(savedState.recentSearchResults ?? []));
  vaseDetails.hidden = true;
  closeRareSaleConfirmation();
  lastSelectedVaseButton = null;
  selectedVase = null;
  vaseCount.textContent = String(foundVases.length);
  shardCount.textContent = String(foundShards);
  attemptCount.textContent = String(searchAttempts);
  renderVaseInventory();
  renderTool();
  renderEnergy();
  renderCoins();
  renderLocation();
  renderJournal();
  updateUpgradeButtons();
  updateActionAvailability();
}

function restoreGame() {
  let storedSave;
  try {
    storedSave = localStorage.getItem(SAVE_KEY);
  } catch {
    showStorageProblem("Хранилище браузера недоступно. Можно продолжить, но прогресс не сохранится.");
    return;
  }

  if (!storedSave) {
    return;
  }

  let parsedSave;
  try {
    parsedSave = JSON.parse(storedSave);
  } catch {
    showStorageProblem("Сохранение повреждено. Экспедиция начата без него.");
    return;
  }

  const savedState = validateSavedState(parsedSave);
  if (!savedState) {
    showStorageProblem("Сохранение не поддерживается или содержит неверные данные. Экспедиция начата без него.");
    return;
  }

  applySavedState(savedState);
}

function getSaveState() {
  return {
    version: SAVE_VERSION,
    foundVases,
    energy,
    maxEnergy,
    currentToolDurability,
    foundShards,
    coins,
    searchAttempts,
    energyCapacityLevel,
    vaseChanceLevel,
    searchSpeedLevel,
    vaseFindChance,
    searchDuration,
    selectedLocation,
    isMistyGalleryUnlocked,
    recentSearchResults,
  };
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(getSaveState()));
  } catch {
    showStorageProblem("Хранилище браузера недоступно. Можно продолжить, но прогресс не сохранится.");
  }
}

function exportSave() {
  const saveFile = new Blob([JSON.stringify(getSaveState(), null, 2)], {
    type: "application/json",
  });
  const downloadUrl = URL.createObjectURL(saveFile);
  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = "glass-depths-save.json";
  downloadLink.click();
  URL.revokeObjectURL(downloadUrl);
  searchFeedback.textContent = "Сохранение скачано в JSON.";
}

async function importSaveFile() {
  const [file] = importSaveFileInput.files;
  if (!file) {
    return;
  }

  try {
    const importedState = validateSavedState(JSON.parse(await file.text()));
    if (!importedState) {
      searchFeedback.textContent = "Файл сохранения не поддерживается или содержит неверные данные.";
      return;
    }

    applySavedState(importedState);
    saveGame();
    searchFeedback.textContent = "Сохранение импортировано.";
  } catch {
    searchFeedback.textContent = "Файл сохранения не удалось прочитать.";
  } finally {
    importSaveFileInput.value = "";
  }
}

function renderTool() {
  toolName.textContent = STARTING_TOOL.name;
  toolDurability.textContent = String(currentToolDurability);
}

function renderCoins() {
  coinCount.textContent = String(coins);
  shopCoinCount.textContent = String(coins);
  renderLocation();
}

function renderEnergy() {
  energyCount.textContent = String(energy);
  maxEnergyCount.textContent = String(maxEnergy);
}

function renderUpgradeSummary() {
  energyUpgradeSummary.textContent = `Запас энергии: уровень ${energyCapacityLevel}, максимум ${maxEnergy}.`;
  vaseChanceUpgradeSummary.textContent = `Шанс находки: уровень ${vaseChanceLevel}, ${Math.round(vaseFindChance * 100)}%.`;
  searchSpeedUpgradeSummary.textContent = `Скорость поиска: уровень ${searchSpeedLevel}, ${searchDuration} мс.`;
}

function getUpgradeCost(baseCost, costIncrease, level) {
  return baseCost + costIncrease * level;
}

function updateUpgradeButtons() {
  const energyCost = getUpgradeCost(ECONOMY.upgrades.energy.baseCost, ECONOMY.upgrades.energy.costIncrease, energyCapacityLevel);
  const vaseCost = getUpgradeCost(ECONOMY.upgrades.vaseChance.baseCost, ECONOMY.upgrades.vaseChance.costIncrease, vaseChanceLevel);
  const speedCost = getUpgradeCost(ECONOMY.upgrades.searchSpeed.baseCost, ECONOMY.upgrades.searchSpeed.costIncrease, searchSpeedLevel);
  upgradeEnergyButton.disabled = energyCapacityLevel >= UPGRADE_MAX_LEVEL || coins < energyCost;
  upgradeVaseChanceButton.disabled = vaseChanceLevel >= UPGRADE_MAX_LEVEL || coins < vaseCost;
  upgradeSearchSpeedButton.disabled = searchSpeedLevel >= UPGRADE_MAX_LEVEL || coins < speedCost;
  upgradeEnergyButton.textContent = energyCapacityLevel >= UPGRADE_MAX_LEVEL ? "Запас энергии: максимум" : `Увеличить запас энергии (${energyCost} монет)`;
  upgradeVaseChanceButton.textContent = vaseChanceLevel >= UPGRADE_MAX_LEVEL ? "Шанс находки: максимум" : `Улучшить шанс находки (${vaseCost} монет)`;
  upgradeSearchSpeedButton.textContent = searchSpeedLevel >= UPGRADE_MAX_LEVEL ? "Скорость поиска: максимум" : `Ускорить поиск (${speedCost} монет)`;
  renderUpgradeSummary();
}

function updateActionAvailability() {
  renderLocation();
  const searchUnavailable = activeActionTimer !== null || energy < SEARCH_ENERGY_COST || currentToolDurability <= 0;
  searchButton.disabled = searchUnavailable;
  searchButton.setAttribute("aria-disabled", String(searchUnavailable));

  const restUnavailable = activeActionTimer !== null || energy >= maxEnergy;
  restButton.disabled = restUnavailable;
  restButton.setAttribute("aria-disabled", String(restUnavailable));

  const repairUnavailable = activeActionTimer !== null
    || currentToolDurability >= STARTING_TOOL.durability
    || foundShards < TOOL_REPAIR_COST;
  repairButton.disabled = repairUnavailable;
  repairButton.setAttribute("aria-disabled", String(repairUnavailable));

  if (activeActionTimer !== null) {
    actionHint.textContent = "Сначала завершите текущее действие.";
  } else {
    const reasons = [];
    if (energy < SEARCH_ENERGY_COST) {
      reasons.push(`Для поиска нужно ${SEARCH_ENERGY_COST} энергии.`);
    }
    if (currentToolDurability <= 0) {
      reasons.push("Кирка сломана: почините её перед поиском.");
    }
    if (
      currentToolDurability < STARTING_TOOL.durability
      && foundShards < TOOL_REPAIR_COST
    ) {
      reasons.push(`Для ремонта нужно ${TOOL_REPAIR_COST} осколка.`);
    }
    actionHint.textContent = reasons.join(" ");
  }
}

function getLocationFindTable(location = selectedLocation) {
  return LOCATION_FIND_TABLES[location] ?? LOCATION_FIND_TABLES[DEFAULT_LOCATION];
}

function getVaseSalePrice(type, rarity) {
  return ECONOMY.vaseTypeSalePrices[type] + ECONOMY.raritySaleBonuses[rarity];
}

function rollVaseRarity(randomValue = Math.random()) {
  let upperBound = 0;
  for (const rarity of VASE_RARITIES) {
    upperBound += rarity.weight;
    if (randomValue < upperBound) {
      return rarity.id;
    }
  }

  return VASE_RARITIES[VASE_RARITIES.length - 1].id;
}

function showVaseDetails(type, rarity, button) {
  lastSelectedVaseButton = button;
  selectedVase = { type, rarity };
  const salePrice = getVaseSalePrice(type, rarity);
  vaseDetailsText.textContent = `${type} — ${VASE_RARITY_LABELS[rarity]}. ${VASE_TYPE_DESCRIPTIONS[type]} Цена продажи: ${salePrice} монет.`;
  sellVaseButton.textContent = `Продать одну вазу (${salePrice} монет)`;
  sellVaseButton.hidden = false;
  rareSaleConfirmation.hidden = true;
  vaseDetails.hidden = false;
  vaseDetailsTitle.focus();
}

function renderVaseCatalog() {
  vaseCatalog.replaceChildren();
  for (const type of VASE_TYPES) {
    for (const [rarity, label] of Object.entries(VASE_RARITY_LABELS)) {
      const item = document.createElement("li");
      item.textContent = `${type} — ${label}`;
      vaseCatalog.append(item);
    }
  }
}

function renderVaseInventory() {
  const groups = new Map();
  for (const vase of foundVases) {
    const key = `${vase.type}:${vase.rarity}`;
    const group = groups.get(key) ?? { ...vase, count: 0 };
    group.count += 1;
    groups.set(key, group);
  }

  let inventoryGroups = [...groups.values()];
  if (selectedRarity !== "all") {
    inventoryGroups = inventoryGroups.filter(({ rarity }) => rarity === selectedRarity);
  }
  if (isInventorySortedByRarity) {
    inventoryGroups.sort(
      (first, second) => RARITY_SORT_ORDER[first.rarity] - RARITY_SORT_ORDER[second.rarity],
    );
  }

  vaseInventory.replaceChildren();
  if (foundVases.length === 0) {
    inventoryEmptyState.textContent = "Инвентарь пуст: найдите первую вазу.";
  } else if (inventoryGroups.length === 0) {
    inventoryEmptyState.textContent = "Нет ваз выбранной редкости.";
  } else {
    inventoryEmptyState.textContent = "";
  }

  for (const { type, rarity, count } of inventoryGroups) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.className = "inventory__item";
    button.type = "button";
    button.textContent = `${type} — ${VASE_RARITY_LABELS[rarity]} × ${count}`;
    button.addEventListener("click", () => showVaseDetails(type, rarity, button));
    item.append(button);
    vaseInventory.append(item);
  }
}

function closeRareSaleConfirmation() {
  rareSaleConfirmation.hidden = true;
  sellVaseButton.hidden = false;
}

function sellSelectedVase() {
  if (!selectedVase) {
    return;
  }

  const vaseIndex = foundVases.findIndex(
    ({ type, rarity }) => type === selectedVase.type && rarity === selectedVase.rarity,
  );
  if (vaseIndex === -1) {
    return;
  }

  const salePrice = getVaseSalePrice(selectedVase.type, selectedVase.rarity);
  foundVases.splice(vaseIndex, 1);
  coins += salePrice;
  vaseCount.textContent = String(foundVases.length);
  renderCoins();
  vaseDetails.hidden = true;
  closeRareSaleConfirmation();
  lastSelectedVaseButton = null;
  selectedVase = null;
  renderVaseInventory();
  searchFeedback.textContent = `Продана одна ваза (+${salePrice} монет).`;
  saveGame();
}

closeVaseDetailsButton.addEventListener("click", () => {
  vaseDetails.hidden = true;
  closeRareSaleConfirmation();
  lastSelectedVaseButton?.focus();
});

sellVaseButton.addEventListener("click", () => {
  if (!selectedVase) {
    return;
  }

  if (selectedVase.rarity === "rare") {
    sellVaseButton.hidden = true;
    rareSaleConfirmation.hidden = false;
    confirmRareSaleButton.focus();
    return;
  }

  sellSelectedVase();
});

confirmRareSaleButton.addEventListener("click", sellSelectedVase);

cancelRareSaleButton.addEventListener("click", () => {
  closeRareSaleConfirmation();
  sellVaseButton.focus();
});

openShopButton.addEventListener("click", () => {
  renderCoins();
  shopView.hidden = false;
  updateUpgradeButtons();
  shopTitle.focus();
});

upgradeEnergyButton.addEventListener("click", () => {
  const cost = getUpgradeCost(ECONOMY.upgrades.energy.baseCost, ECONOMY.upgrades.energy.costIncrease, energyCapacityLevel);
  if (energyCapacityLevel >= UPGRADE_MAX_LEVEL || coins < cost) {
    return;
  }

  coins -= cost;
  maxEnergy += ENERGY_CAPACITY_INCREASE;
  energyCapacityLevel += 1;
  renderCoins();
  renderEnergy();
  updateUpgradeButtons();
  updateActionAvailability();
  searchFeedback.textContent = "Максимальный запас энергии увеличен.";
  saveGame();
});

upgradeVaseChanceButton.addEventListener("click", () => {
  const cost = getUpgradeCost(ECONOMY.upgrades.vaseChance.baseCost, ECONOMY.upgrades.vaseChance.costIncrease, vaseChanceLevel);
  if (vaseChanceLevel >= UPGRADE_MAX_LEVEL || coins < cost) {
    return;
  }

  coins -= cost;
  vaseFindChance = Math.min(MAX_VASE_FIND_CHANCE, vaseFindChance + VASE_CHANCE_INCREASE);
  vaseChanceLevel += 1;
  renderCoins();
  updateUpgradeButtons();
  searchFeedback.textContent = "Шанс найти вазу увеличен.";
  saveGame();
});

upgradeSearchSpeedButton.addEventListener("click", () => {
  const cost = getUpgradeCost(ECONOMY.upgrades.searchSpeed.baseCost, ECONOMY.upgrades.searchSpeed.costIncrease, searchSpeedLevel);
  if (searchSpeedLevel >= UPGRADE_MAX_LEVEL || coins < cost) {
    return;
  }

  coins -= cost;
  searchDuration = Math.max(MIN_SEARCH_DURATION, searchDuration - SEARCH_DURATION_REDUCTION);
  searchSpeedLevel += 1;
  renderCoins();
  updateUpgradeButtons();
  searchFeedback.textContent = "Следующий поиск будет быстрее.";
  saveGame();
});

closeShopButton.addEventListener("click", () => {
  shopView.hidden = true;
  openShopButton.focus();
});

rarityFilter.addEventListener("change", () => {
  selectedRarity = rarityFilter.value;
  vaseDetails.hidden = true;
  closeRareSaleConfirmation();
  lastSelectedVaseButton = null;
  selectedVase = null;
  renderVaseInventory();
});

sortInventoryButton.addEventListener("click", () => {
  isInventorySortedByRarity = !isInventorySortedByRarity;
  sortInventoryButton.setAttribute("aria-pressed", String(isInventorySortedByRarity));
  sortInventoryButton.textContent = isInventorySortedByRarity
    ? "Вернуть порядок находок"
    : "Сортировать по редкости";
  renderVaseInventory();
});

repairButton.addEventListener("click", () => {
  if (
    activeActionTimer !== null
    || currentToolDurability >= STARTING_TOOL.durability
    || foundShards < TOOL_REPAIR_COST
  ) {
    return;
  }

  foundShards -= TOOL_REPAIR_COST;
  shardCount.textContent = String(foundShards);
  currentToolDurability = STARTING_TOOL.durability;
  renderTool();
  searchFeedback.textContent = "Инструмент отремонтирован.";
  updateActionAvailability();
  saveGame();
});

restButton.addEventListener("click", () => {
  if (activeActionTimer !== null || energy >= STARTING_ENERGY) {
    return;
  }

  searchProgress.textContent = "Идёт отдых…";
  searchProgress.hidden = false;
  activeActionTimer = setTimeout(() => {
    energy = Math.min(maxEnergy, energy + REST_ENERGY_RECOVERY);
    renderEnergy();
    searchFeedback.textContent = "Отдых восстановил энергию.";
    activeActionTimer = null;
    searchProgress.hidden = true;
    searchProgress.textContent = "Идёт поиск…";
    updateActionAvailability();
    saveGame();
  }, REST_DURATION);
  updateActionAvailability();
});

startButton.addEventListener("click", () => {
  introScreen.hidden = true;
  expeditionScreen.hidden = false;
  expeditionTitle.focus();
});

searchButton.addEventListener("click", () => {
  if (activeActionTimer !== null || energy < SEARCH_ENERGY_COST || currentToolDurability <= 0) {
    return;
  }

  energy -= SEARCH_ENERGY_COST;
  renderEnergy();
  currentToolDurability -= 1;
  renderTool();
  searchProgress.textContent = "Идёт поиск…";
  searchProgress.hidden = false;
  activeActionTimer = setTimeout(() => {
    searchAttempts += 1;
    attemptCount.textContent = String(searchAttempts);
    const findTable = getLocationFindTable();
    const locationVaseChance = Math.max(0, Math.min(1, vaseFindChance + findTable.vaseChanceBonus));
    const shardThreshold = Math.min(1, locationVaseChance + findTable.shardChance);
    const searchRoll = Math.random();
    let journalEntry;
    if (searchRoll < locationVaseChance) {
      const vaseType = findTable.vaseTypes[
        Math.floor(Math.random() * findTable.vaseTypes.length)
      ];
      foundVases.push({ type: vaseType, rarity: rollVaseRarity() });
      vaseCount.textContent = String(foundVases.length);
      renderVaseInventory();
      journalEntry = `Найдена ваза: ${vaseType}.`;
      searchFeedback.textContent = `Последняя находка — ${vaseType} № ${foundVases.length}.`;
    } else if (searchRoll < shardThreshold) {
      const shards = 1 + Math.floor(Math.random() * 3);
      foundShards += shards;
      shardCount.textContent = String(foundShards);
      journalEntry = `Найдены стеклянные осколки: +${shards}.`;
      searchFeedback.textContent = `Последняя находка: стеклянные осколки (+${shards}).`;
    } else {
      journalEntry = "Поиск завершён без находок.";
      searchFeedback.textContent = "Поиск завершён: ничего не найдено. Попробуйте ещё раз.";
    }
    addJournalEntry(journalEntry);
    activeActionTimer = null;
    updateActionAvailability();
    searchProgress.hidden = true;
    saveGame();
  }, searchDuration);
  updateActionAvailability();
});

for (const button of locationButtons) {
  button.addEventListener("click", () => {
    if (activeActionTimer !== null) {
      return;
    }

    if (button.dataset.location === "misty-gallery" && !isMistyGalleryUnlocked) {
      return;
    }

    selectedLocation = button.dataset.location;
    renderLocation();
    searchFeedback.textContent = `Выбрана локация: ${EXPEDITION_LOCATIONS[selectedLocation]}.`;
    saveGame();
  });
}

unlockMistyGalleryButton.addEventListener("click", () => {
  if (activeActionTimer !== null || isMistyGalleryUnlocked || coins < MISTY_GALLERY_UNLOCK_COST) {
    return;
  }

  coins -= MISTY_GALLERY_UNLOCK_COST;
  isMistyGalleryUnlocked = true;
  renderCoins();
  searchFeedback.textContent = "Туманная галерея открыта.";
  saveGame();
});

exportSaveButton.addEventListener("click", exportSave);
importSaveButton.addEventListener("click", () => importSaveFileInput.click());
importSaveFileInput.addEventListener("change", importSaveFile);

function resetExpedition(shouldSave = true) {
  clearTimeout(activeActionTimer);
  activeActionTimer = null;
  searchProgress.hidden = true;
  searchProgress.textContent = "Идёт поиск…";
  energy = STARTING_ENERGY;
  maxEnergy = STARTING_ENERGY;
  energyCapacityLevel = 0;
  vaseChanceLevel = 0;
  vaseFindChance = STARTING_VASE_FIND_CHANCE;
  searchSpeedLevel = 0;
  searchDuration = SEARCH_DURATION;
  selectedLocation = DEFAULT_LOCATION;
  isMistyGalleryUnlocked = false;
  recentSearchResults.length = 0;
  updateUpgradeButtons();
  renderEnergy();
  currentToolDurability = STARTING_TOOL.durability;
  renderTool();
  foundVases.length = 0;
  vaseInventory.replaceChildren();
  vaseDetails.hidden = true;
  closeRareSaleConfirmation();
  lastSelectedVaseButton = null;
  selectedVase = null;
  foundShards = 0;
  coins = 0;
  searchAttempts = 0;
  vaseCount.textContent = "0";
  shardCount.textContent = "0";
  renderCoins();
  attemptCount.textContent = "0";
  searchFeedback.textContent = "";
  renderVaseInventory();
  renderJournal();
  updateActionAvailability();
  if (shouldSave) {
    saveGame();
  }
}

function closePersistentResetConfirmation() {
  persistentResetConfirmation.hidden = true;
}

resetButton.addEventListener("click", () => resetExpedition());

resetPersistentProgressButton.addEventListener("click", () => {
  persistentResetConfirmation.hidden = false;
  persistentResetTitle.focus();
});

cancelPersistentResetButton.addEventListener("click", () => {
  closePersistentResetConfirmation();
  resetPersistentProgressButton.focus();
});

confirmPersistentResetButton.addEventListener("click", () => {
  closePersistentResetConfirmation();
  resetExpedition(false);
  try {
    localStorage.removeItem(SAVE_KEY);
    searchFeedback.textContent = "Сохранённый прогресс очищен.";
  } catch {
    showStorageProblem("Экспедиция сброшена, но хранилище браузера недоступно: сохранение не удалось удалить.");
  }
});

renderVaseCatalog();
renderVaseInventory();
renderJournal();
renderTool();
renderEnergy();
renderCoins();
renderLocation();
updateUpgradeButtons();
updateActionAvailability();
restoreGame();
