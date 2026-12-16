import { createClient } from "@supabase/supabase-js";
import "./style.css";

const authForm = document.querySelector("#auth-form");
const authView = document.querySelector("#auth-view");
const pendingView = document.querySelector("#pending-view");
const pendingEmail = document.querySelector("#pending-email");
const proofUploadForm = document.querySelector("#proof-upload-form");
const proofFileInput = document.querySelector("#proof-file");
const proofUploadButton = document.querySelector("#proof-upload-button");
const proofUploadStatus = document.querySelector("#proof-upload-status");
const pendingSignoutButton = document.querySelector("#pending-signout-button");
const accountView = document.querySelector("#account-view");
const worldBossLauncher = document.querySelector("#world-boss-launcher");
const worldBossDialog = document.querySelector("#world-boss-dialog");
const worldBossDialogClose = document.querySelector("#world-boss-dialog-close");
const petInfoDialog = document.querySelector("#pet-info-dialog");
const petInfoDialogClose = document.querySelector("#pet-info-dialog-close");
const petInfoImage = document.querySelector("#pet-info-image");
const petInfoName = document.querySelector("#pet-info-name");
const petInfoLevel = document.querySelector("#pet-info-level");
const petInfoEarnings = document.querySelector("#pet-info-earnings");
const petInfoAttack = document.querySelector("#pet-info-attack");
const petInfoDefense = document.querySelector("#pet-info-defense");
const petInfoHp = document.querySelector("#pet-info-hp");
const petInfoPoints = document.querySelector("#pet-info-points");
const petInfoStatus = document.querySelector("#pet-info-status");
const petInfoAllocateAttack = document.querySelector("#pet-info-allocate-attack");
const petInfoAllocateDefense = document.querySelector("#pet-info-allocate-defense");
const petInfoAllocateHp = document.querySelector("#pet-info-allocate-hp");
const accountTabs = Array.from(document.querySelectorAll(".account-tab"));
const accountTabPanels = Array.from(document.querySelectorAll(".account-tab-panel"));
const adminTab = document.querySelector("#admin-tab");
const adminSectionTabs = Array.from(document.querySelectorAll(".admin-section-tab"));
const adminSectionPanels = Array.from(document.querySelectorAll(".admin-section-panel"));
const supportChat = document.querySelector("#support-chat");
const supportChatLauncher = document.querySelector("#support-chat-launcher");
const supportChatPanel = document.querySelector("#support-chat-panel");
const supportChatClose = document.querySelector("#support-chat-close");
const supportChatMessages = document.querySelector("#support-chat-messages");
const supportChatStatus = document.querySelector("#support-chat-status");
const supportChatForm = document.querySelector("#support-chat-form");
const supportChatInput = document.querySelector("#support-chat-input");
const supportChatSend = document.querySelector("#support-chat-send");
const adminSupportStatus = document.querySelector("#admin-support-status");
const adminSupportConversations = document.querySelector("#admin-support-conversations");
const adminSupportMessages = document.querySelector("#admin-support-messages");
const adminSupportThreadTitle = document.querySelector("#admin-support-thread-title");
const refreshSupportConversationsButton = document.querySelector("#refresh-support-conversations");
const adminSupportReplyForm = document.querySelector("#admin-support-reply-form");
const adminSupportReply = document.querySelector("#admin-support-reply");
const adminSupportSend = document.querySelector("#admin-support-send");
const adminWorldBossCurrent = document.querySelector("#admin-world-boss-current");
const adminWorldBossForm = document.querySelector("#admin-world-boss-form");
const adminWorldBossAmount = document.querySelector("#admin-world-boss-amount");
const adminWorldBossSubtract = document.querySelector("#admin-world-boss-subtract");
const adminWorldBossAdd = document.querySelector("#admin-world-boss-add");
const adminWorldBossReopen = document.querySelector("#admin-world-boss-reopen");
const adminWorldBossControlsForm = document.querySelector("#admin-world-boss-controls-form");
const adminWorldBossAttackEnabled = document.querySelector("#admin-world-boss-attack-enabled");
const adminWorldBossAttackInterval = document.querySelector("#admin-world-boss-attack-interval");
const adminWorldBossAttackBasePercent = document.querySelector("#admin-world-boss-attack-base-percent");
const adminWorldBossAttackMinPercent = document.querySelector("#admin-world-boss-attack-min-percent");
const adminWorldBossEarthquakeEnabled = document.querySelector("#admin-world-boss-earthquake-enabled");
const adminWorldBossEarthquakeTrigger = document.querySelector("#admin-world-boss-earthquake-trigger");
const adminWorldBossEarthquakeBasePercent = document.querySelector("#admin-world-boss-earthquake-base-percent");
const adminWorldBossEarthquakeMinPercent = document.querySelector("#admin-world-boss-earthquake-min-percent");
const adminWorldBossSaveControls = document.querySelector("#admin-world-boss-save-controls");
const adminWorldBossAttackNow = document.querySelector("#admin-world-boss-attack-now");
const adminWorldBossEarthquakeNow = document.querySelector("#admin-world-boss-earthquake-now");
const adminWorldBossStatus = document.querySelector("#admin-world-boss-status");
const authStatus = document.querySelector("#auth-status");
const accountStatus = document.querySelector("#account-status");
const adminStatus = document.querySelector("#admin-status");
const adminPanel = document.querySelector("#admin-panel");
const pendingMembersList = document.querySelector("#pending-members-list");
const approvedMembersList = document.querySelector("#approved-members-list");
const bannedMembersList = document.querySelector("#banned-members-list");
const adminRecipientsList = document.querySelector("#admin-recipients-list");
const adminWithdrawalsList = document.querySelector("#admin-withdrawals-list");
const pendingWithdrawalCount = document.querySelector("#pending-withdrawal-count");
const pendingMemberCount = document.querySelector("#pending-member-count");
const approvedMemberCount = document.querySelector("#approved-member-count");
const bannedMemberCount = document.querySelector("#banned-member-count");
const refreshMembersButton = document.querySelector("#refresh-members");
const submitButton = document.querySelector("#submit-button");
const submitLabel = document.querySelector("#submit-label");
const loginTab = document.querySelector("#login-tab");
const registerTab = document.querySelector("#register-tab");
const passwordInput = document.querySelector("#password");
const passwordHelp = document.querySelector("#password-help");
const togglePasswordButton = document.querySelector("#toggle-password");
const nicknameField = document.querySelector("#nickname-field");
const nicknameInput = document.querySelector("#nickname");
const emailInput = document.querySelector("#email");
const accountEmail = document.querySelector("#account-email");
const accountGreeting = document.querySelector("#account-greeting");
const accountPoints = document.querySelector("#account-points");
const accountReferralCoins = document.querySelector("#account-referral-coins");
const pointsHistoryList = document.querySelector("#points-history-list");
const pointsHistoryStatus = document.querySelector("#points-history-status");
const refreshPointsHistoryButton = document.querySelector("#refresh-points-history");
const signoutButton = document.querySelector("#signout-button");
const pageSubtitle = document.querySelector("#page-subtitle");
const selfPointsForm = document.querySelector("#self-points-form");
const selfPointsInput = document.querySelector("#self-points-amount");
const selfPointsNote = document.querySelector("#self-points-note");
const selfPointsButton = document.querySelector("#self-points-button");
const adminPointsHistoryList = document.querySelector("#admin-points-history-list");
const adminPointsHistoryStatus = document.querySelector("#admin-points-history-status");
const refreshAdminPointsHistoryButton = document.querySelector("#refresh-admin-points-history");
const adminPointsHistoryUser = document.querySelector("#admin-points-history-user");
const petCreateButton = document.querySelector("#pet-create-button");
const petShopStatus = document.querySelector("#pet-shop-status");
const petShopList = document.querySelector("#pet-shop-list");
const shopItemStatus = document.querySelector("#shop-item-status");
const shopItemList = document.querySelector("#shop-item-list");
const activePetsList = document.querySelector("#active-pets-list");
const idlePetsList = document.querySelector("#idle-pets-list");
const activePetsCount = document.querySelector("#active-pets-count");
const idlePetsCount = document.querySelector("#idle-pets-count");
const activePetsEmpty = document.querySelector("#active-pets-empty");
const idlePetsEmpty = document.querySelector("#idle-pets-empty");
const activePetStatus = document.querySelector("#active-pet-status");
const petEarningsStatus = document.querySelector("#pet-earnings-status");
const petCreateForm = document.querySelector("#pet-create-form");
const adminPetList = document.querySelector("#admin-pet-list");
const shopItemCreateForm = document.querySelector("#shop-item-create-form");
const shopItemCreateButton = document.querySelector("#shop-item-create-button");
const shopItemCreateType = document.querySelector("#shop-item-create-type");
const adminShopItemList = document.querySelector("#admin-shop-item-list");
const referralLink = document.querySelector("#referral-link");
const copyReferralLink = document.querySelector("#copy-referral-link");
const referralCoins = document.querySelector("#referral-coins");
const referralStatus = document.querySelector("#referral-status");
const inventoryStatus = document.querySelector("#inventory-status");
const inventoryList = document.querySelector("#inventory-list");
const inventoryItemCount = document.querySelector("#inventory-item-count");
const inventoryCategoryButtons = Array.from(document.querySelectorAll(".inventory-category"));
const inventorySelectedName = document.querySelector("#inventory-selected-name");
const inventorySelectedDescription = document.querySelector("#inventory-selected-description");
const inventoryUseButton = document.querySelector("#inventory-use");
const inventoryDeleteButton = document.querySelector("#inventory-delete");
const carePetOption = document.querySelector("#care-pet-option");
const carePetTarget = document.querySelector("#care-pet-target");
const boostPetOption = document.querySelector("#boost-pet-option");
const boostPetTarget = document.querySelector("#boost-pet-target");
const itemPetOption = document.querySelector("#item-pet-option");
const itemPetTarget = document.querySelector("#item-pet-target");
const incubatorOption = document.querySelector("#incubator-option");
const incubatorChoice = document.querySelector("#incubator-choice");
const expeditionPetSelect = document.querySelector("#expedition-pet-select");
const expeditionAction = document.querySelector("#expedition-action");
const expeditionStatus = document.querySelector("#expedition-status");
const worldBossPetSelect = document.querySelector("#world-boss-pet-select");
const worldBossAction = document.querySelector("#world-boss-action");
const worldBossStatus = document.querySelector("#world-boss-status");
const worldBossAnnouncement = document.querySelector("#world-boss-announcement");
const worldBossHealthBar = document.querySelector("#world-boss-health-bar");
const worldBossPetStats = document.querySelector("#world-boss-pet-stats");
const worldBossLeaderboard = document.querySelector("#world-boss-leaderboard");
const worldBossParticipants = document.querySelector("#world-boss-participants");
const worldBossOwnedPets = document.querySelector("#world-boss-owned-pets");
const worldBossParticipantCount = document.querySelector("#world-boss-participant-count");
const incubationStatus = document.querySelector("#incubation-status");
const hatchEggButton = document.querySelector("#hatch-egg-button");
const craftingRecipes = document.querySelector("#crafting-recipes");
const craftingStatus = document.querySelector("#crafting-status");
const homeDecorList = document.querySelector("#home-decor-list");
const withdrawalPointsBalance = document.querySelector("#withdrawal-points-balance");
const withdrawalCoinsBalance = document.querySelector("#withdrawal-coins-balance");
const withdrawalSlipsBalance = document.querySelector("#withdrawal-slips-balance");
const withdrawalRequestForm = document.querySelector("#withdrawal-request-form");
const withdrawalClaimDialog = document.querySelector("#withdrawal-claim-dialog");
const withdrawalClaimAmount = document.querySelector("#withdrawal-claim-amount");
const withdrawalDialogClose = document.querySelector("#withdrawal-dialog-close");
const withdrawalDialogStatus = document.querySelector("#withdrawal-dialog-status");
const withdrawalGcashNameInput = document.querySelector("#withdrawal-gcash-name");
const withdrawalGcashNumberInput = document.querySelector("#withdrawal-gcash-number");
const withdrawalSubmitButton = document.querySelector("#submit-withdrawal-request");
const withdrawalStatus = document.querySelector("#withdrawal-status");
const withdrawalHistoryList = document.querySelector("#withdrawal-history-list");
const withdrawalAmountButtons = Array.from(
  document.querySelectorAll("[data-withdrawal-amount]"),
);
const shopWithdrawalCoins = document.querySelector("#shop-withdrawal-coins");
const shopBuyOneWithdrawalSlipButton = document.querySelector("#shop-buy-one-withdrawal-slip");
const shopBuyTwoWithdrawalSlipsButton = document.querySelector("#shop-buy-two-withdrawal-slips");
const shopWithdrawalStatus = document.querySelector("#shop-withdrawal-status");
let selectedWithdrawalAmount = null;

for (const button of inventoryCategoryButtons) {
  button.addEventListener("click", () => {
    inventoryCategory = button.dataset.inventoryCategory;
    renderInventory();
  });
}
for (const tab of adminSectionTabs) {
  tab.addEventListener("click", () => setAdminSection(tab.dataset.adminSection));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = adminSectionTabs.indexOf(tab);
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? adminSectionTabs.length - 1
        : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + adminSectionTabs.length) % adminSectionTabs.length;
    const nextTab = adminSectionTabs[nextIndex];
    setAdminSection(nextTab.dataset.adminSection);
    nextTab.focus();
  });
}
inventoryUseButton.addEventListener("click", () => void useSelectedInventoryItem());
inventoryDeleteButton.addEventListener("click", () => void deleteInventoryItem());
expeditionAction.addEventListener("click", () => void handleExpeditionAction());
worldBossAction.addEventListener("click", () => void joinWorldBoss());
worldBossPetSelect.addEventListener("change", renderWorldBoss);
hatchEggButton.addEventListener("click", () => void hatchIncubatedEgg());
adminWorldBossForm.addEventListener("submit", (event) => event.preventDefault());
adminWorldBossControlsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  void saveWorldBossControls();
});
adminWorldBossSubtract.addEventListener("click", () => void adjustWorldBossHp(-1));
adminWorldBossAdd.addEventListener("click", () => void adjustWorldBossHp(1));
adminWorldBossReopen.addEventListener("click", () => void reopenWorldBoss());
adminWorldBossAttackNow.addEventListener("click", () => void triggerWorldBossControl("world_boss_admin_attack_now"));
adminWorldBossEarthquakeNow.addEventListener("click", () => void triggerWorldBossControl("world_boss_admin_earthquake_now"));
worldBossLauncher.addEventListener("click", () => {
  if (!worldBossDialog.open) {
    worldBossDialog.showModal();
    void loadWorldBoss();
  }
});
worldBossDialogClose.addEventListener("click", () => worldBossDialog.close());
worldBossDialog.addEventListener("click", (event) => {
  if (event.target === worldBossDialog) worldBossDialog.close();
});
worldBossDialog.addEventListener("close", () => {
  if (worldBossPollTimer !== null) {
    window.clearTimeout(worldBossPollTimer);
    worldBossPollTimer = null;
  }
});
petInfoDialogClose.addEventListener("click", () => petInfoDialog.close());
petInfoDialog.addEventListener("click", (event) => {
  if (event.target === petInfoDialog) petInfoDialog.close();
});
petInfoAllocateAttack.addEventListener("click", () => void allocatePetStat("attack"));
petInfoAllocateDefense.addEventListener("click", () => void allocatePetStat("defense"));
petInfoAllocateHp.addEventListener("click", () => void allocatePetStat("hp"));

let mode = "login";
let supabase;
let signedInUserId = null;
let currentPointsBalance = 0;
let currentReferralCoinBalance = 0;
let fractionalPointsBalance = 0;
let sessionRenderId = 0;
let adminRequestInFlight = false;
let activePetCount = 0;
let earningsTimer = null;
let adminPointsHistoryRequestId = 0;
let supportChatPollTimer = null;
let selectedSupportConversationId = null;
let supportThreadRequestId = 0;
let supportConversationRequestId = 0;
let adminSupportThreadRequestId = 0;
let inventoryItems = [];
let selectedInventoryItemType = null;
let inventoryCategory = "all";
let ownedPetCache = [];
let activeExpedition = null;
let activeIncubation = null;
let equippedDecor = [];
let worldBossState = null;
let petInfoOwnedPetId = null;
let worldBossPollTimer = null;
let worldBossAnnouncementTimer = null;
let worldBossAnnouncementWeek = null;
let worldBossAnnouncementIsVictory = false;
let worldBossAnnouncementDefeatWeek = null;
let adminWorldBossRequestInFlight = false;

const gameItemDefinitions = {
  welcome_gift_box: { category: "boxes", glyph: "🎁" },
  mochi_boss_coin: { category: "special", glyph: "🪙" },
  revive_pill: { category: "special", glyph: "💊" },
  egg_shell: { category: "materials", glyph: "🥚" },
  soft_leaf: { category: "materials", glyph: "🍃" },
  cotton_boll: { category: "materials", glyph: "☁️" },
  sweet_berry: { category: "materials", glyph: "🍓" },
  driftwood: { category: "materials", glyph: "🪵" },
  moon_crystal: { category: "materials", glyph: "💎" },
  common_egg: { category: "eggs", glyph: "🥚" },
  basic_incubator: { category: "incubators", glyph: "🧺" },
  cozy_incubator: { category: "incubators", glyph: "🪺" },
  advanced_incubator: { category: "incubators", glyph: "✨" },
  mochi_treat: { category: "care", glyph: "🍡" },
  grooming_brush: { category: "care", glyph: "🪮" },
  decor_soft_bed: { category: "decor", glyph: "🛏️" },
  decor_plush_toy: { category: "decor", glyph: "🧸" },
  decor_star_lamp: { category: "decor", glyph: "💡" },
  withdrawal_slip: { category: "withdrawal", glyph: "🎟️" },
  syringe_sss: { category: "special", glyph: "💉" },
  syringe_s: { category: "special", glyph: "💉" },
  syringe_a: { category: "special", glyph: "💉" },
  syringe_b: { category: "special", glyph: "💉" },
  syringe_c: { category: "special", glyph: "💉" },
  syringe_d: { category: "special", glyph: "💉" },
  mochi_bun: { category: "special", glyph: "🥮" },
  potion: { category: "special", glyph: "🧪" },
  max_potion: { category: "special", glyph: "⚗️" },
  mochi_candy: { category: "special", glyph: "🍬" },
  mochi_large_candy: { category: "special", glyph: "🍭" },
  damage_juice: { category: "special", glyph: "🧃" },
  strengthening_juice: { category: "special", glyph: "💪" },
  hp_juice: { category: "special", glyph: "❤️" },
  forbidden_pill: { category: "special", glyph: "🔮" },
  referral_coin: { category: "withdrawal", glyph: "🪙" },
};

const craftingRecipeDefinitions = [
  { id: "common_egg", name: "Common Egg", costs: "3 Egg Shells", requires: [["egg_shell", 3]], glyph: "🥚" },
  { id: "referral_coin", name: "Referral Coin", costs: "1,000 Mochi Boss Coins + 500 Moon Crystals + 100 Cotton Bolls + 50 Driftwood + 50 Soft Leaves", requires: [["mochi_boss_coin", 1000], ["moon_crystal", 500], ["cotton_boll", 100], ["driftwood", 50], ["soft_leaf", 50]], glyph: "🪙" },
  { id: "basic_incubator", name: "Basic Incubator", costs: "2 Cotton Bolls + 1 Driftwood", requires: [["cotton_boll", 2], ["driftwood", 1]], glyph: "🧺" },
  { id: "cozy_incubator", name: "Cozy Incubator", costs: "3 Cotton Bolls + 2 Soft Leaves", requires: [["cotton_boll", 3], ["soft_leaf", 2]], glyph: "🪺" },
  { id: "advanced_incubator", name: "Advanced Incubator", costs: "3 Moon Crystals + 2 Cotton Bolls", requires: [["moon_crystal", 3], ["cotton_boll", 2]], glyph: "✨" },
  { id: "mochi_treat", name: "Mochi Treat", costs: "1 Sweet Berry + 1 Soft Leaf", requires: [["sweet_berry", 1], ["soft_leaf", 1]], glyph: "🍡" },
  { id: "grooming_brush", name: "Grooming Brush", costs: "1 Driftwood + 2 Cotton Bolls", requires: [["driftwood", 1], ["cotton_boll", 2]], glyph: "🪮" },
  { id: "decor_soft_bed", name: "Soft Pet Bed", costs: "3 Cotton Bolls + 2 Soft Leaves", requires: [["cotton_boll", 3], ["soft_leaf", 2]], glyph: "🛏️" },
  { id: "decor_plush_toy", name: "Plush Toy", costs: "2 Cotton Bolls + 2 Sweet Berries", requires: [["cotton_boll", 2], ["sweet_berry", 2]], glyph: "🧸" },
  { id: "decor_star_lamp", name: "Star Lamp", costs: "2 Moon Crystals + 1 Driftwood", requires: [["moon_crystal", 2], ["driftwood", 1]], glyph: "💡" },
];

const adminGrantableItems = [
  ["referred_common_gift_box", "Referred Gift Box"],
  ["welcome_gift_box", "Welcome Gift Box"],
  ["egg_shell", "Egg Shell"],
  ["soft_leaf", "Soft Leaf"],
  ["cotton_boll", "Cotton Boll"],
  ["sweet_berry", "Sweet Berry"],
  ["driftwood", "Driftwood"],
  ["moon_crystal", "Moon Crystal"],
  ["common_egg", "Common Egg"],
  ["basic_incubator", "Basic Incubator"],
  ["cozy_incubator", "Cozy Incubator"],
  ["advanced_incubator", "Advanced Incubator"],
  ["mochi_treat", "Mochi Treat"],
  ["grooming_brush", "Grooming Brush"],
  ["decor_soft_bed", "Soft Pet Bed"],
  ["decor_plush_toy", "Plush Toy"],
  ["decor_star_lamp", "Star Lamp"],
  ["withdrawal_slip", "Withdrawal Slip"],
  ["revive_pill", "Revive Pill"],
  ["mochi_boss_coin", "Mochi Boss Coin"],
  ["syringe_sss", "Syringe (SSS)"],
  ["syringe_s", "Syringe (S)"],
  ["syringe_a", "Syringe (A)"],
  ["syringe_b", "Syringe (B)"],
  ["syringe_c", "Syringe (C)"],
  ["syringe_d", "Syringe (D)"],
  ["mochi_bun", "Mochi Bun"],
  ["potion", "Potion"],
  ["max_potion", "Max Potion"],
  ["mochi_candy", "Mochi Candy"],
  ["mochi_large_candy", "Mochi Large Candy"],
  ["damage_juice", "Damage Juice"],
  ["strengthening_juice", "Strengthening Juice"],
  ["hp_juice", "HP Juice"],
  ["forbidden_pill", "Forbidden Pill"],
  ["referral_coin", "Referral Coin"],
];

for (const [itemType, itemName] of adminGrantableItems) {
  const option = document.createElement("option");
  option.value = itemType;
  option.textContent = itemName;
  shopItemCreateType.append(option);
}

function updateShopItemCreateOptions(items) {
  const listedTypes = new Set(items.map((item) => item.item_type));
  for (const option of shopItemCreateType.options) {
    if (!option.value) continue;
    const itemName = adminGrantableItems.find(([itemType]) => itemType === option.value)?.[1];
    const isListed = listedTypes.has(option.value);
    option.disabled = isListed;
    option.textContent = isListed ? `${itemName} (already listed)` : itemName;
  }
}

renderCraftingRecipes();

function showStatus(element, message, kind = "") {
  element.textContent = message;
  element.className = `status${kind ? ` status--${kind}` : ""}`;
}

function setMode(nextMode) {
  mode = nextMode;
  const registering = mode === "register";
  document.querySelector("#page-title").textContent = registering ? "Join the family!" : "Welcome back!";
  pageSubtitle.textContent = registering
    ? "Create your account and meet your Mochipets."
    : "Sign in to visit your Mochipets home.";
  submitLabel.textContent = registering ? "Create my account" : "Sign in";
  loginTab.classList.toggle("is-active", !registering);
  registerTab.classList.toggle("is-active", registering);
  loginTab.setAttribute("aria-selected", String(!registering));
  registerTab.setAttribute("aria-selected", String(registering));
  passwordInput.autocomplete = registering ? "new-password" : "current-password";
  passwordInput.minLength = registering ? 8 : 1;
  passwordInput.placeholder = registering ? "Choose a password" : "Enter your password";
  passwordHelp.hidden = !registering;
  nicknameField.hidden = !registering;
  nicknameInput.required = registering;
  nicknameInput.disabled = !registering;
  showStatus(authStatus, "");
}

function setAccountTab(tabName, focus = false) {
  const selectedTab = accountTabs.find(
    (tab) => tab.dataset.accountTab === tabName && !tab.hidden,
  );
  if (!selectedTab) return;

  for (const tab of accountTabs) {
    const selected = tab === selectedTab;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  for (const panel of accountTabPanels) {
    panel.hidden = panel.id !== selectedTab.getAttribute("aria-controls");
  }
  if (focus) selectedTab.focus();
}

function openAccountTab(tabName, focus = false) {
  setAccountTab(tabName, focus);
  if (tabName === "home") void loadPointsHistory();
  if (tabName === "withdrawal") {
    void Promise.all([
      refreshWithdrawalBalances(),
      loadInventory(),
      loadWithdrawalData(),
    ]);
  }
}

function setAdminSection(sectionName) {
  const selectedTab = adminSectionTabs.find((tab) => tab.dataset.adminSection === sectionName);
  if (!selectedTab) return;

  for (const tab of adminSectionTabs) {
    const selected = tab === selectedTab;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  for (const panel of adminSectionPanels) {
    panel.hidden = panel.id !== selectedTab.getAttribute("aria-controls");
  }
  if (sectionName === "world-boss" && !adminPanel.hidden) {
    void loadAdminWorldBoss();
  }
  if (sectionName === "points" && !adminPanel.hidden) {
    void loadAdminPointsHistory();
  }
  if (sectionName === "support" && !adminPanel.hidden) {
    void loadSupportConversations();
    startSupportPolling();
  } else if (supportChatPanel.hidden) {
    stopSupportPolling();
  }
}

function renderSignedOut() {
  stopSupportPolling();
  supportThreadRequestId += 1;
  supportConversationRequestId += 1;
  adminSupportThreadRequestId += 1;
  signedInUserId = null;
  currentPointsBalance = 0;
  fractionalPointsBalance = 0;
  activePetCount = 0;
  ownedPetCache = [];
  activeExpedition = null;
  activeIncubation = null;
  equippedDecor = [];
  worldBossState = null;
  petInfoOwnedPetId = null;
  worldBossLauncher.hidden = true;
  if (worldBossDialog.open) worldBossDialog.close();
  if (petInfoDialog.open) petInfoDialog.close();
  worldBossAnnouncement.hidden = true;
  if (worldBossAnnouncementTimer !== null) {
    window.clearTimeout(worldBossAnnouncementTimer);
    worldBossAnnouncementTimer = null;
  }
  worldBossAnnouncementWeek = null;
  document.body.classList.remove("has-world-boss-announcement");
  if (earningsTimer !== null) {
    window.clearInterval(earningsTimer);
    earningsTimer = null;
  }
  authView.hidden = false;
  pendingView.hidden = true;
  accountView.hidden = true;
  supportChat.hidden = true;
  supportChatPanel.hidden = true;
  supportChatLauncher.setAttribute("aria-expanded", "false");
  supportChatMessages.replaceChildren();
  adminSupportConversations.replaceChildren();
  adminSupportMessages.replaceChildren();
  selectedSupportConversationId = null;
  pointsHistoryList.replaceChildren();
  pointsHistoryStatus.textContent = "";
  adminPointsHistoryList.replaceChildren();
  adminPointsHistoryStatus.textContent = "";
  document.querySelector("#withdrawal-tab").hidden = false;
  adminTab.hidden = true;
  adminPanel.hidden = true;
  setMode("login");
  setAccountTab("home");
}

async function renderSession(session) {
  const renderId = ++sessionRenderId;
  supportThreadRequestId += 1;
  supportConversationRequestId += 1;
  adminSupportThreadRequestId += 1;
  supportChat.hidden = true;
  if (earningsTimer !== null) {
    window.clearInterval(earningsTimer);
    earningsTimer = null;
  }
  const signedIn = Boolean(session);
  if (!signedIn) {
    renderSignedOut();
    return;
  }
  worldBossLauncher.hidden = true;
  signedInUserId = session.user.id;

  authView.hidden = true;
  pendingView.hidden = true;
  accountView.hidden = true;
  adminTab.hidden = true;
  adminPanel.hidden = true;
  setAccountTab("home");
  accountEmail.textContent = session.user.email ?? "Your Mochipets account";
  showStatus(accountStatus, "Checking your account…");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("status, role, points_balance, referral_code, referral_coins, nickname")
    .eq("id", session.user.id)
    .maybeSingle();

  if (renderId !== sessionRenderId) return;
  if (error || !profile) {
    showStatus(
      accountStatus,
      error ? `Could not check account approval: ${error.message}` : "Account profile not found.",
      "error",
    );
    return;
  }

  if (profile.status === "pending") {
    pendingEmail.textContent = session.user.email ?? "";
    pendingView.hidden = false;
    document.querySelector("#page-title").textContent = "Waiting for approval";
    pageSubtitle.textContent = "Your account is being reviewed by the Mochipets team.";
    showStatus(proofUploadStatus, "");
    return;
  }

  if (profile.status !== "approved") {
    renderSignedOut();
    await supabase.auth.signOut();
    showStatus(authStatus, "This account has been banned. Contact Mochipets support.", "error");
    return;
  }

  accountView.hidden = false;
  supportChat.hidden = false;
  worldBossLauncher.hidden = false;
  document.querySelector("#withdrawal-tab").hidden = false;
  accountGreeting.textContent = profile.nickname
    ? `Welcome home, ${profile.nickname}!`
    : "You’re home!";
  document.querySelector("#page-title").textContent = "Welcome back!";
  pageSubtitle.textContent = "Sign in to visit your Mochipets home.";
  currentPointsBalance = Number(profile.points_balance);
  const referralCode = String(profile.referral_code ?? "").trim();
  const referralCoinCount = Number(profile.referral_coins ?? 0);
  currentReferralCoinBalance = referralCoinCount;
  accountReferralCoins.textContent = referralCoinCount.toLocaleString();
  referralCoins.textContent = `${referralCoinCount.toLocaleString()} Referral Coin${referralCoinCount === 1 ? "" : "s"}`;
  const baseUrl = new URL(import.meta.env.BASE_URL, window.location.origin);
  baseUrl.searchParams.set("ref", referralCode);
  referralLink.value = baseUrl.toString();
  renderPointsBalance();
  showStatus(accountStatus, "Your pet adventure starts here.", "success");
  await Promise.all([loadPetShop(), loadInventory(), loadGameFeatures()]);
  await loadWithdrawalData();
  await loadOwnedPets();
  if (renderId !== sessionRenderId) return;
  await loadWorldBoss();
  if (renderId !== sessionRenderId) return;
  await refreshPetEarnings(session.user.id);
  if (renderId !== sessionRenderId) return;
  await loadPointsHistory();
  earningsTimer = window.setInterval(() => {
    void refreshPetEarnings(session.user.id);
    void loadWorldBoss();
    renderGameActivityTimers();
  }, 60_000);
  if (profile.role === "admin") {
    adminTab.hidden = false;
    adminPanel.hidden = false;
    setAdminSection("approvals");
    await loadMembers();
  }
}

async function getFunctionError(error) {
  const response = error?.context instanceof Response ? error.context.clone() : null;
  const payload = response ? await response.json().catch(() => null) : null;
  return payload?.error || error?.message || "Request failed. Please try again.";
}

async function invokeAccountAdmin(body) {
  const { data, error } = await supabase.functions.invoke("account-admin", { body });
  if (error) throw new Error(await getFunctionError(error));
  if (data?.error) throw new Error(data.error);
  return data;
}

function renderPointsBalance() {
  accountPoints.textContent = (currentPointsBalance + fractionalPointsBalance).toLocaleString(
    undefined,
    { minimumFractionDigits: 2, maximumFractionDigits: 8 },
  );
}

function petImagePath(imageKey) {
  const imageNames = {
    cat: "mochi-cat.svg",
    puppy: "mochi-puppy.svg",
    bunny: "mochi-bunny.svg",
    fox: "mochi-fox.svg",
    bear: "mochi-bear.svg",
    dragon: "mochi-dragon.svg",
  };
  const imageName = imageNames[imageKey];
  if (!imageName) throw new Error("Pet artwork is not configured.");
  return `${import.meta.env.BASE_URL}pets/${imageName}`;
}

function createPetImage(pet) {
  const image = document.createElement("img");
  image.className = "pet-card-image";
  image.src = petImagePath(pet.image_key);
  image.alt = pet.name;
  return image;
}

function formatPetRate(rate) {
  return Number(rate).toFixed(5);
}

function getPetLevel(level) {
  return Math.max(1, Math.min(50, Number(level) || 1));
}

function getPetXpRequired(level) {
  return level >= 50 ? 0 : 100 + (getPetLevel(level) - 1) * 25;
}

function getEffectivePetRate(pet) {
  const level = getPetLevel(pet.level);
  return Number(pet.points_per_hour) + (level - 1) * 0.02;
}

function getPetCombatStats(ownedPet) {
  const rarityStats = {
    common: { defense: 5, hp: 100 },
    uncommon: { defense: 8, hp: 120 },
    rare: { defense: 12, hp: 145 },
    epic: { defense: 18, hp: 175 },
    legendary: { defense: 25, hp: 210 },
    mythical: { defense: 35, hp: 250 },
    godly: { defense: 50, hp: 300 },
  };
  const baseStats = rarityStats[ownedPet.rarity] ?? rarityStats.common;
  const level = getPetLevel(ownedPet.level);
  const attackPoints = Number(ownedPet.attack_stat_points) || 0;
  const defensePoints = Number(ownedPet.defense_stat_points) || 0;
  const hpPoints = Number(ownedPet.hp_stat_points) || 0;
  const attackJuiceActive = ownedPet.attack_juice_until &&
    new Date(ownedPet.attack_juice_until) > new Date();
  const defenseJuiceActive = ownedPet.defense_juice_until &&
    new Date(ownedPet.defense_juice_until) > new Date();
  const hpJuiceActive = ownedPet.hp_juice_until &&
    new Date(ownedPet.hp_juice_until) > new Date();
  return {
    attack: Math.max(
      1,
      Math.floor(100 + Number(ownedPet.points_per_hour || 0) * 10000 + level * 50),
    ) + attackPoints * 10 + (attackJuiceActive ? 100 : 0),
    defense: baseStats.defense + defensePoints + (defenseJuiceActive ? 100 : 0),
    maxHp: baseStats.hp + hpPoints * 10 + (hpJuiceActive ? 300 : 0),
    pointsAvailable: Math.max(
      0,
      level - 1 + (Number(ownedPet.stat_point_bonus) || 0) -
        attackPoints - defensePoints - hpPoints,
    ),
  };
}

function renderPetInfo(ownedPet) {
  const pet = ownedPet?.pet_catalog;
  if (!pet) return;

  const level = getPetLevel(ownedPet.level);
  const xpRequired = getPetXpRequired(level);
  const xp = Number(ownedPet.xp) || 0;
  const stats = getPetCombatStats(ownedPet);
  const raidPet = worldBossState?.userPets?.find(
    (fighter) => fighter.ownedPetId === ownedPet.id,
  );
  petInfoImage.src = petImagePath(pet.image_key);
  petInfoImage.alt = pet.name;
  petInfoName.textContent = `${pet.name} · ${ownedPet.rarity}`;
  petInfoLevel.textContent = level >= 50
    ? "Level 50 · Max level"
    : `Level ${level} · ${xp.toFixed(1)}/${xpRequired} XP`;
  petInfoEarnings.textContent =
    `${formatPetRate(getEffectivePetRate(ownedPet))} MochiPoints/hour`;
  petInfoAttack.textContent = `${stats.attack} ATK/hour`;
  petInfoDefense.textContent = String(stats.defense);
  petInfoHp.textContent = raidPet
    ? `${raidPet.currentHp}/${stats.maxHp}`
    : `${stats.maxHp} max HP`;
  petInfoPoints.textContent =
    `${stats.pointsAvailable} unspent stat point${stats.pointsAvailable === 1 ? "" : "s"}`;
  petInfoAllocateAttack.disabled = stats.pointsAvailable < 1;
  petInfoAllocateDefense.disabled = stats.pointsAvailable < 1;
  petInfoAllocateHp.disabled = stats.pointsAvailable < 1;
}

function openPetInfo(ownedPet) {
  petInfoOwnedPetId = ownedPet.id;
  renderPetInfo(ownedPet);
  petInfoStatus.textContent = "";
  if (!petInfoDialog.open) petInfoDialog.showModal();
}

async function allocatePetStat(stat) {
  const ownedPetId = petInfoOwnedPetId;
  if (!ownedPetId) return;
  const buttons = [petInfoAllocateAttack, petInfoAllocateDefense, petInfoAllocateHp];
  if (buttons.every((button) => button.disabled)) return;
  buttons.forEach((button) => {
    button.disabled = true;
  });
  petInfoStatus.textContent = "Allocating one stat point…";
  try {
    await invokeAccountAdmin({
      action: "allocate_pet_stat",
      ownedPetId,
      stat,
    });
    const petsLoaded = await loadOwnedPets();
    if (!petsLoaded) throw new Error(activePetStatus.textContent);
    await loadWorldBoss();
    const updatedPet = ownedPetCache.find((pet) => pet.id === ownedPetId);
    if (!updatedPet) throw new Error("Could not reload your pet after allocating the stat point.");
    renderPetInfo(updatedPet);
    petInfoStatus.textContent = "Stat point assigned permanently.";
  } catch (error) {
    const selectedPet = ownedPetCache.find((pet) => pet.id === ownedPetId);
    if (selectedPet) renderPetInfo(selectedPet);
    petInfoStatus.textContent = error.message;
  }
}

function getRarityLabel(rarity) {
  return rarity.charAt(0).toUpperCase() + rarity.slice(1);
}

function formatListingPrice(listing) {
  const prices = [
    [Number(listing.price_points), "MochiPoints"],
    [Number(listing.price_referral_coins), "Referral Coins"],
    [Number(listing.price_withdrawal_slips), "Withdrawal Slips"],
  ];
  return prices
    .filter(([amount]) => amount > 0)
    .map(([amount, currency]) => `${Number(amount).toLocaleString()} ${currency}`)
    .join(" + ");
}

function listingPurchaseShortfall(listing) {
  if (currentPointsBalance < Number(listing.price_points)) return "Need more MochiPoints";
  if (currentReferralCoinBalance < Number(listing.price_referral_coins)) {
    return "Need more Referral Coins";
  }
  const slips = Number(
    inventoryItems.find((item) => item.item_type === "withdrawal_slip")?.quantity ?? 0,
  );
  if (slips < Number(listing.price_withdrawal_slips)) return "Need more Withdrawal Slips";
  return "";
}

function createRarityBadge(rarity) {
  const badge = document.createElement("span");
  badge.className = `rarity-badge rarity-badge--${rarity}`;
  badge.textContent = getRarityLabel(rarity);
  return badge;
}

function createShopPetCard(pet) {
  const card = document.createElement("article");
  card.className = "pet-card";
  card.append(createPetImage(pet));

  const name = document.createElement("h4");
  name.textContent = pet.name;

  const description = document.createElement("p");
  description.className = "pet-card-description";
  description.textContent = pet.description || "A new little friend is waiting for you.";

  const details = document.createElement("div");
  details.className = "pet-card-meta";
  const price = document.createElement("span");
  price.textContent = formatListingPrice(pet);
  const stock = document.createElement("span");
  stock.textContent = pet.stock > 0 ? `${pet.stock} in stock` : "Sold out";
  const rarityDetails = document.createElement("span");
  rarityDetails.className = "pet-rarity-details";
  rarityDetails.append(
    createRarityBadge(pet.rarity),
    document.createTextNode(`${formatPetRate(pet.points_per_hour)} points/hour`),
  );
  details.append(price, stock, rarityDetails);

  const buyButton = document.createElement("button");
  buyButton.className = "pet-card-button pet-card-button--buy";
  buyButton.type = "button";
  buyButton.dataset.pricePoints = String(pet.price_points);
  buyButton.dataset.priceReferralCoins = String(pet.price_referral_coins);
  buyButton.dataset.priceWithdrawalSlips = String(pet.price_withdrawal_slips);
  buyButton.dataset.stock = String(pet.stock);
  const shortfall = listingPurchaseShortfall(pet);
  buyButton.textContent = pet.stock < 1 ? "Sold out" : shortfall || "Buy";
  buyButton.disabled = pet.stock < 1 || Boolean(shortfall);
  buyButton.addEventListener("click", () => void purchasePet(pet, buyButton));

  card.append(name, description, details, buyButton);
  return card;
}

function createShopItemCard(item) {
  const card = document.createElement("article");
  card.className = "pet-card shop-item-card";

  const art = document.createElement("span");
  art.className = "shop-item-art";
  art.setAttribute("aria-hidden", "true");
  art.textContent = gameItemDefinitions[item.item_type]?.glyph ?? "📦";

  const name = document.createElement("h4");
  name.textContent = item.name;

  const description = document.createElement("p");
  description.className = "pet-card-description";
  description.textContent = item.description || "A special item for your Mochipets.";

  const details = document.createElement("div");
  details.className = "pet-card-meta";
  const price = document.createElement("span");
  price.textContent = formatListingPrice(item);
  const stock = document.createElement("span");
  stock.textContent = item.stock > 0 ? `${item.stock} in stock` : "Sold out";
  details.append(price, stock);

  const buyButton = document.createElement("button");
  buyButton.className = "pet-card-button shop-item-buy-button";
  buyButton.type = "button";
  buyButton.dataset.pricePoints = String(item.price_points);
  buyButton.dataset.priceReferralCoins = String(item.price_referral_coins);
  buyButton.dataset.priceWithdrawalSlips = String(item.price_withdrawal_slips);
  buyButton.dataset.stock = String(item.stock);
  const shortfall = listingPurchaseShortfall(item);
  buyButton.textContent = item.stock < 1 ? "Sold out" : shortfall || "Buy";
  buyButton.disabled = item.stock < 1 || Boolean(shortfall);
  buyButton.addEventListener("click", () => void purchaseShopItem(item, buyButton));

  card.append(art, name, description, details, buyButton);
  return card;
}

function createOwnedPetCard(ownedPet, mergePartner = null) {
  const pet = ownedPet.pet_catalog;
  if (!pet) return null;

  const card = document.createElement("article");
  card.className = `pet-card owned-pet-card${ownedPet.is_active ? " pet-card--active" : ""}`;
  card.dataset.ownedPetId = ownedPet.id;
  const imageButton = document.createElement("button");
  imageButton.type = "button";
  imageButton.className = "pet-card-image-button";
  imageButton.setAttribute("aria-label", `View ${pet.name} info and combat stats`);
  imageButton.setAttribute("aria-haspopup", "dialog");
  imageButton.setAttribute("aria-controls", "pet-info-dialog");
  imageButton.append(createPetImage(pet));
  imageButton.addEventListener("click", () => openPetInfo(ownedPet));
  card.append(imageButton);
  const isExploring = activeExpedition?.owned_pet_id === ownedPet.id;

  const rarity = createRarityBadge(ownedPet.rarity);
  card.append(rarity);

  const name = document.createElement("h4");
  name.textContent = pet.name;

  const level = getPetLevel(ownedPet.level);
  const xp = Number(ownedPet.xp) || 0;
  const xpRequired = getPetXpRequired(level);
  const levelDescription = document.createElement("p");
  levelDescription.className = "pet-card-description pet-card-level";
  levelDescription.textContent = level >= 50
    ? "Level 50 · Max level"
    : `Level ${level} · ${xp.toFixed(1)}/${xpRequired} XP`;

  const description = document.createElement("p");
  description.className = "pet-card-description";
  description.textContent = `${isExploring ? "Exploring" : ownedPet.is_active ? "Active" : "Idle"} · ${formatPetRate(getEffectivePetRate(ownedPet))} points/hour · Affection ${ownedPet.affection ?? 0}/100`;
  const faintedStatus = document.createElement("p");
  faintedStatus.className = "pet-card-description pet-card-faint-status";
  faintedStatus.textContent = "Fainted in the World Boss raid · not earning until revived.";
  faintedStatus.hidden = true;
  const reviveButton = document.createElement("button");
  reviveButton.className = "pet-card-button pet-card-button--revive";
  reviveButton.type = "button";
  reviveButton.hidden = true;
  reviveButton.addEventListener("click", () => {
    void reviveOwnedPet(ownedPet.id, reviveButton);
  });
  if (level < 50) {
    const progress = document.createElement("div");
    progress.className = "pet-level-progress";
    progress.setAttribute("aria-label", `Level ${level} progress`);
    const progressBar = document.createElement("span");
    progressBar.style.width = `${Math.min(100, Math.max(0, xp / xpRequired * 100))}%`;
    progress.append(progressBar);
    card.append(progress);
  }
  if (ownedPet.earnings_boost_until && new Date(ownedPet.earnings_boost_until) > new Date()) {
    const boostStatus = document.createElement("p");
    boostStatus.className = "pet-card-description";
    boostStatus.textContent = `2× earnings until ${new Date(ownedPet.earnings_boost_until).toLocaleTimeString()}`;
    card.append(boostStatus);
  }

  const activateButton = document.createElement("button");
  activateButton.className = ownedPet.is_active
    ? "pet-card-button pet-card-button--active"
    : "pet-card-button";
  activateButton.type = "button";
  activateButton.textContent = isExploring
    ? "On expedition"
    : ownedPet.is_active
    ? "Set idle"
    : activePetCount >= 6
      ? "6 active — set one idle"
      : "Activate";
  activateButton.disabled = isExploring || (!ownedPet.is_active && activePetCount >= 6);
  activateButton.addEventListener("click", () =>
    void setPetActive(ownedPet, !ownedPet.is_active, activateButton),
  );

  const salePrice = Number(pet.price_points) / 2;
  const sellButton = document.createElement("button");
  sellButton.className = "pet-card-button pet-card-button--sell";
  sellButton.type = "button";
  sellButton.textContent = `Sell for ${salePrice.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  sellButton.disabled = isExploring;
  sellButton.addEventListener("click", () => void sellPet(ownedPet, sellButton));

  card.append(
    name,
    levelDescription,
    description,
    faintedStatus,
    reviveButton,
    activateButton,
    sellButton,
  );
  if (mergePartner) {
    const mergeButton = document.createElement("button");
    mergeButton.className = "pet-card-button pet-card-button--merge";
    mergeButton.type = "button";
    mergeButton.textContent = `Merge with ${mergePartner.pet_catalog.name}`;
    mergeButton.addEventListener("click", () => void mergePets(ownedPet, mergePartner, mergeButton));
    card.append(mergeButton);
  }
  return card;
}

function updateOwnedPetFaintedStatus() {
  const faintedPetIds = new Set(
    (worldBossState?.userPets ?? [])
      .filter((pet) => pet.fainted && pet.ownedPetId)
      .map((pet) => pet.ownedPetId),
  );
  const revivePills = Number(
    inventoryItems.find((item) => item.item_type === "revive_pill")?.quantity ?? 0,
  );
  for (const card of document.querySelectorAll(".owned-pet-card")) {
    const isFainted = faintedPetIds.has(card.dataset.ownedPetId);
    card.classList.toggle("pet-card--fainted", isFainted);
    const status = card.querySelector(".pet-card-faint-status");
    if (status) status.hidden = !isFainted;
    const reviveButton = card.querySelector(".pet-card-button--revive");
    if (reviveButton) {
      reviveButton.hidden = !isFainted;
      reviveButton.disabled = revivePills < 1;
      reviveButton.textContent = revivePills > 0 ? "Revive with pill" : "Need a Revive Pill";
    }
  }
}

function updateShopPurchaseAvailability() {
  for (const button of document.querySelectorAll(
    "#pet-shop-list .pet-card-button--buy, #shop-item-list .shop-item-buy-button",
  )) {
    const stock = Number(button.dataset.stock);
    const listing = {
      price_points: Number(button.dataset.pricePoints),
      price_referral_coins: Number(button.dataset.priceReferralCoins),
      price_withdrawal_slips: Number(button.dataset.priceWithdrawalSlips),
    };
    const shortfall = listingPurchaseShortfall(listing);
    button.textContent = stock < 1 ? "Sold out" : shortfall || "Buy";
    button.disabled = stock < 1 || Boolean(shortfall);
  }
}

async function purchaseShopItem(item, button) {
  if (!supabase || !signedInUserId || button.disabled) return;
  button.disabled = true;
  showStatus(shopItemStatus, `Buying ${item.name}…`);
  try {
    const result = await invokeAccountAdmin({
      action: "purchase_shop_item",
      itemId: item.id,
    });
    currentPointsBalance = Number(result.balance);
    currentReferralCoinBalance = Number(result.referralCoins);
    renderPointsBalance();
    const [shopLoaded, inventoryLoaded, balancesLoaded] = await Promise.all([
      loadPetShop(),
      loadInventory(),
      refreshWithdrawalBalances(shopItemStatus),
    ]);
    showStatus(
      shopItemStatus,
      shopLoaded && inventoryLoaded && balancesLoaded
        ? `${result.name} added to your inventory.`
        : `${result.name} purchased, but some details did not refresh. Reload to check your shop and inventory.`,
      shopLoaded && inventoryLoaded && balancesLoaded ? "success" : "error",
    );
  } catch (error) {
    showStatus(shopItemStatus, error.message, "error");
  } finally {
    button.disabled = false;
    updateShopPurchaseAvailability();
  }
}

async function refreshPetEarnings(userId = signedInUserId) {
  if (!supabase || !userId || userId !== signedInUserId) return false;
  try {
    const result = await invokeAccountAdmin({ action: "collect_earnings" });
    if (userId !== signedInUserId) return false;
    currentPointsBalance = Number(result.balance);
    fractionalPointsBalance = Number(result.fractional ?? 0);
    renderPointsBalance();
    updateShopPurchaseAvailability();
    const earned = Number(result.earned);
    const levelUps = Number(result.levelUps) || 0;
    petEarningsStatus.textContent = earned > 0
      ? `${earned.toLocaleString()} MochiPoints earned from active pets.${levelUps > 0 ? ` ${levelUps} pet level${levelUps === 1 ? "" : "s"} gained!` : ""}`
      : activePetCount > 0
        ? levelUps > 0
          ? `Active pets gained ${levelUps} level${levelUps === 1 ? "" : "s"} while earning!`
          : "Active pets earn passively, including while you are away. Fractional points are saved."
        : "Activate pets to start passive MochiPoint earnings.";
    if (levelUps > 0) await loadOwnedPets();
    return true;
  } catch (error) {
    petEarningsStatus.textContent = `Could not update passive earnings: ${error.message}`;
    return false;
  }
}

async function loadPetShop() {
  if (!supabase || !signedInUserId) return false;
  showStatus(petShopStatus, "Loading pets…");

  try {
    const { data: pets, error } = await supabase
      .from("pet_catalog")
      .select("id, name, description, image_key, rarity, points_per_hour, price_points, price_referral_coins, price_withdrawal_slips, stock")
      .eq("is_active", true)
      .order("price_points", { ascending: true });
    if (error) throw error;

    const { data: items, error: itemsError } = await supabase
      .from("shop_items")
      .select("id, item_type, name, description, price_points, price_referral_coins, price_withdrawal_slips, stock")
      .eq("is_active", true)
      .order("created_at", { ascending: true });
    if (itemsError) throw itemsError;

    petShopList.replaceChildren();
    if (!pets?.length) {
      showStatus(petShopStatus, "The shop is getting ready for its first pets.", "success");
    } else {
      for (const pet of pets) {
        petShopList.append(createShopPetCard(pet));
      }
      showStatus(petShopStatus, "", "success");
    }
    shopItemList.replaceChildren();
    for (const item of items ?? []) {
      shopItemList.append(createShopItemCard(item));
    }
    showStatus(
      shopItemStatus,
      items?.length ? "" : "No additional shop items are available right now.",
      "success",
    );
    return true;
  } catch (error) {
    showStatus(petShopStatus, `Could not load the pet shop: ${error.message}`, "error");
    showStatus(shopItemStatus, "Shop items could not be loaded.", "error");
    return false;
  }
}

async function loadOwnedPets() {
  if (!supabase || !signedInUserId) return false;

  try {
    const { data: ownedPets, error } = await supabase
      .from("owned_pets")
      .select("id, is_active, purchased_at, rarity, points_per_hour, earnings_boost_until, affection, level, xp, attack_stat_points, defense_stat_points, hp_stat_points, stat_point_bonus, attack_juice_until, defense_juice_until, hp_juice_until, pet_catalog(name, description, image_key, price_points)")
      .eq("profile_id", signedInUserId)
      .order("purchased_at", { ascending: false });
    if (error) throw error;

    ownedPetCache = ownedPets ?? [];
    renderWorldBoss();
    const activePets = (ownedPets ?? []).filter((pet) => pet.is_active);
    const idlePets = (ownedPets ?? []).filter((pet) => !pet.is_active);
    const mergePartners = new Map();
    const mergeGroups = new Map();
    for (const pet of idlePets) {
      if (
        pet.rarity === "godly" ||
        !pet.pet_catalog ||
        activeExpedition?.owned_pet_id === pet.id
      ) continue;
      const key = `${pet.pet_catalog.image_key}:${pet.rarity}`;
      const group = mergeGroups.get(key) ?? [];
      group.push(pet);
      mergeGroups.set(key, group);
    }
    for (const group of mergeGroups.values()) {
      for (let index = 0; index + 1 < group.length; index += 2) {
        mergePartners.set(group[index].id, group[index + 1]);
      }
    }
    activePetCount = activePets.length;
    activePetsList.replaceChildren();
    idlePetsList.replaceChildren();
    activePetsCount.textContent = `${activePetCount}/6`;
    idlePetsCount.textContent = String(idlePets.length);
    activePetsEmpty.hidden = activePets.length > 0;
    idlePetsEmpty.hidden = idlePets.length > 0;
    activePetStatus.textContent = `${activePetCount}/6 pets active. Activate up to six; idle pets do not earn MochiPoints.`;
    petEarningsStatus.textContent = activePetCount > 0
      ? "Active pets earn passively, including while you are away. Fainted pets pause earnings until revived."
      : "Activate pets to start passive MochiPoint earnings.";
    for (const ownedPet of activePets) {
      const card = createOwnedPetCard(ownedPet);
      if (card) activePetsList.append(card);
    }
    for (const ownedPet of idlePets) {
      const card = createOwnedPetCard(ownedPet, mergePartners.get(ownedPet.id));
      if (card) idlePetsList.append(card);
    }
    updateOwnedPetFaintedStatus();
    renderGameActivitySelectors();
    renderInventory();
    return true;
  } catch (error) {
    activePetStatus.textContent = `Could not load your Mochipets: ${error.message}`;
    return false;
  }
}

async function loadInventory() {
  if (!supabase || !signedInUserId) return false;
  inventoryStatus.textContent = "Loading inventory…";

  try {
    const { data: items, error } = await supabase
      .from("inventory_items")
      .select("item_type, quantity, name, description")
      .eq("profile_id", signedInUserId)
      .order("created_at", { ascending: true });
    if (error) throw error;

    inventoryItems = (items ?? []).filter((item) => item.quantity > 0);
    if (!inventoryItems.some((item) => item.item_type === selectedInventoryItemType)) {
      selectedInventoryItemType = null;
    }
    if (!inventoryItems.length) {
      inventoryStatus.textContent = "Your inventory is empty.";
    } else {
      inventoryStatus.textContent = `${inventoryItems.length} item type(s) in your bag.`;
    }
    renderInventory();
    updateOwnedPetFaintedStatus();
    renderWithdrawalBalances();
    renderCraftingRecipes();
    return true;
  } catch (error) {
    inventoryStatus.textContent = `Could not load inventory: ${error.message}`;
    return false;
  }
}

function renderInventory() {
  const visibleItems = inventoryCategory === "all"
    ? inventoryItems
    : inventoryItems.filter((item) => {
        const category = item.item_type.endsWith("_box")
          ? "boxes"
          : item.item_type.startsWith("shop_item_")
            ? "shop"
            : gameItemDefinitions[item.item_type]?.category;
        return category === inventoryCategory;
      });
  if (
    selectedInventoryItemType &&
    !visibleItems.some((item) => item.item_type === selectedInventoryItemType)
  ) {
    selectedInventoryItemType = null;
  }
  if (!selectedInventoryItemType && visibleItems.length) {
    selectedInventoryItemType = visibleItems[0].item_type;
  }

  inventoryItemCount.textContent = `${inventoryItems.reduce((sum, item) => sum + item.quantity, 0)} items`;
  inventoryList.replaceChildren();
  for (const item of visibleItems) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "inventory-card";
    tile.classList.toggle("is-selected", item.item_type === selectedInventoryItemType);
    tile.setAttribute("aria-pressed", String(item.item_type === selectedInventoryItemType));
    tile.setAttribute("aria-label", `${item.name}, quantity ${item.quantity}`);

    const art = document.createElement("span");
    art.className = "inventory-item-art";
    art.setAttribute("aria-hidden", "true");
    const glyph = gameItemDefinitions[item.item_type]?.glyph;
    if (glyph) {
      art.classList.add("inventory-item-art--glyph");
      art.textContent = glyph;
    } else {
      const box = document.createElement("span");
      box.className = "inventory-box-art";
      const boxRibbon = document.createElement("span");
      boxRibbon.className = "inventory-box-ribbon";
      box.append(boxRibbon);
      art.append(box);
    }

    const quantity = document.createElement("span");
    quantity.className = "inventory-quantity";
    quantity.textContent = `×${item.quantity}`;

    const name = document.createElement("span");
    name.className = "inventory-card-name";
    name.textContent = item.name;
    tile.append(art, quantity, name);
    tile.addEventListener("click", () => {
      selectedInventoryItemType = item.item_type;
      renderInventory();
    });
    inventoryList.append(tile);
  }

  const selectedItem = visibleItems.find((item) => item.item_type === selectedInventoryItemType);
  inventorySelectedName.textContent = selectedItem?.name ?? "Select an item";
  inventorySelectedDescription.textContent = itemDescriptionForInventoryItem(selectedItem);
  const itemType = selectedItem?.item_type;
  const isCareItem = itemType === "mochi_treat" || itemType === "grooming_brush";
  const isDecorItem = itemType?.startsWith("decor_") ?? false;
  const isEgg = itemType === "common_egg";
  const syringeRarities = {
    syringe_sss: "Godly",
    syringe_s: "Mythical",
    syringe_a: "Epic",
    syringe_b: "Rare",
    syringe_c: "Uncommon",
    syringe_d: "Common",
  };
  const isSyringe = Object.hasOwn(syringeRarities, itemType);
  const isMochiBun = itemType === "mochi_bun";
  const combatItems = new Set([
    "potion",
    "max_potion",
    "mochi_candy",
    "mochi_large_candy",
    "damage_juice",
    "strengthening_juice",
    "hp_juice",
    "forbidden_pill",
  ]);
  const isCombatItem = combatItems.has(itemType);
  const isReferralCoin = itemType === "referral_coin";
  const isGiftBox = itemType === "welcome_gift_box" ||
    itemType === "referred_common_gift_box";
  const isUsable = itemType === "referred_common_gift_box" ||
    itemType === "welcome_gift_box" || isCareItem || isDecorItem || isEgg || isSyringe ||
    isMochiBun || isCombatItem || isReferralCoin;
  carePetOption.hidden = !isCareItem;
  incubatorOption.hidden = !isEgg;
  boostPetOption.hidden = !isMochiBun;
  itemPetOption.hidden = !isCombatItem;
  inventoryUseButton.hidden = !isUsable;
  if (isEgg) {
    const availableIncubators = inventoryItems.filter((item) =>
      ["basic_incubator", "cozy_incubator", "advanced_incubator"].includes(item.item_type)
    );
    const selectedIncubator = availableIncubators.find(
      (item) => item.item_type === incubatorChoice.value,
    ) ?? availableIncubators[0];
    incubatorChoice.replaceChildren();
    for (const incubator of availableIncubators) {
      const option = document.createElement("option");
      option.value = incubator.item_type;
      option.textContent = `${incubator.name} (${incubator.quantity})`;
      incubatorChoice.append(option);
    }
    if (selectedIncubator) incubatorChoice.value = selectedIncubator.item_type;
  }
  populateCarePetOptions();
  populateBoostPetOptions();
  const itemTargetPets = populateItemPetOptions(itemType);
  inventoryUseButton.textContent = isEgg
    ? "Start incubation"
    : isGiftBox
      ? "Open gift box"
      : isReferralCoin
        ? "Redeem Referral Coin"
    : isSyringe
      ? `Hatch ${syringeRarities[itemType]} pet`
      : isMochiBun
        ? "Double earnings for 20 minutes"
      : itemType === "potion"
        ? "Heal 20% HP"
      : itemType === "max_potion"
        ? "Restore full HP"
      : itemType === "mochi_candy"
        ? "Add 1 level"
      : itemType === "mochi_large_candy"
        ? "Add 2 levels"
      : itemType === "damage_juice"
        ? "Boost damage for 1 hour"
      : itemType === "strengthening_juice"
        ? "Boost defense for 1 hour"
      : itemType === "hp_juice"
        ? "Boost HP for 1 hour"
      : itemType === "forbidden_pill"
        ? "Gain 10 stat points"
        : isCareItem
          ? "Care for pet"
          : isDecorItem
            ? "Equip at home"
            : "Use";
  inventoryUseButton.disabled =
    !selectedItem ||
    (isEgg && !inventoryItems.some((item) =>
      ["basic_incubator", "cozy_incubator", "advanced_incubator"].includes(item.item_type)
    )) ||
    (isSyringe && !inventoryItems.some((item) => item.item_type === "common_egg")) ||
    (isMochiBun && !ownedPetCache.some((pet) => pet.is_active)) ||
    (isCareItem && !ownedPetCache.some((pet) => Number(pet.affection ?? 0) < 100)) ||
    (isCombatItem && itemTargetPets.length === 0);
  inventoryDeleteButton.disabled = !selectedItem;
  for (const button of inventoryCategoryButtons) {
    const isActive = button.dataset.inventoryCategory === inventoryCategory;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }
  updateShopPurchaseAvailability();
}

function itemDescriptionForInventoryItem(item) {
  if (!item) return "Choose an item from your bag to see its details.";
  if (item.item_type === "common_egg") {
    return "Use an incubator to hatch a random Common pet over time, or use a Syringe to hatch one instantly at its tier.";
  }
  if (item.item_type === "welcome_gift_box") {
    return "Open for 1 Common Egg, 1 A-rank Syringe, 10 Mochi Buns, 5 Moon Crystals, and 2 random Common pets.";
  }
  if (item.item_type === "referral_coin") {
    return "Redeem to add one Referral Coin to your account balance. Use Referral Coins to buy Withdrawal Slips.";
  }
  if (item.item_type === "potion" || item.item_type === "max_potion") {
    return "Heals a living pet that has joined this week's World Boss raid. It cannot revive a fainted pet.";
  }
  if (item.item_type === "damage_juice") {
    return "Adds 100 World Boss damage per hour for one hour. If the pet has not joined yet, the boost is applied when it joins.";
  }
  if (item.item_type === "strengthening_juice" || item.item_type === "hp_juice") {
    return "Adds a temporary World Boss combat bonus for one hour. If the pet has not joined yet, the boost is applied when it joins.";
  }
  if (item.item_type === "forbidden_pill") {
    return "Permanently grants 10 unspent stat points to one pet.";
  }
  if (item.item_type === "mochi_candy" || item.item_type === "mochi_large_candy") {
    return `Immediately adds ${item.item_type === "mochi_candy" ? "1" : "2"} level${item.item_type === "mochi_candy" ? "" : "s"} to one pet, up to level 50.`;
  }
  return item.description;
}

function populateCarePetOptions() {
  const previousPetId = carePetTarget.value;
  const pets = ownedPetCache.filter((pet) => Number(pet.affection ?? 0) < 100);
  carePetTarget.replaceChildren();
  for (const pet of pets) {
    const option = document.createElement("option");
    option.value = pet.id;
    option.textContent = `${pet.pet_catalog?.name ?? "Mochipet"} (${pet.affection ?? 0}/100)`;
    carePetTarget.append(option);
  }
  if (pets.some((pet) => pet.id === previousPetId)) carePetTarget.value = previousPetId;
  carePetTarget.disabled = pets.length === 0;
}

function populateBoostPetOptions() {
  const previousPetId = boostPetTarget.value;
  const pets = ownedPetCache.filter((pet) => pet.is_active);
  boostPetTarget.replaceChildren();
  for (const pet of pets) {
    const option = document.createElement("option");
    option.value = pet.id;
    option.textContent = `${pet.pet_catalog?.name ?? "Mochipet"} (${getRarityLabel(pet.rarity)})`;
    boostPetTarget.append(option);
  }
  if (pets.some((pet) => pet.id === previousPetId)) boostPetTarget.value = previousPetId;
  boostPetTarget.disabled = pets.length === 0;
}

function populateItemPetOptions(itemType) {
  const previousPetId = itemPetTarget.value;
  const raidPets = worldBossState?.userPets ?? [];
  let pets = ownedPetCache;
  if (itemType === "potion" || itemType === "max_potion") {
    pets = ownedPetCache.filter((pet) => {
      const fighter = raidPets.find((entry) => entry.ownedPetId === pet.id);
      return fighter && !fighter.fainted &&
        Number(fighter.currentHp) < Number(fighter.maxHp);
    });
  } else if (itemType === "mochi_candy") {
    pets = ownedPetCache.filter((pet) => getPetLevel(pet.level) < 50);
  } else if (itemType === "mochi_large_candy") {
    pets = ownedPetCache.filter((pet) => getPetLevel(pet.level) < 50);
  }
  itemPetTarget.replaceChildren();
  for (const pet of pets) {
    const option = document.createElement("option");
    option.value = pet.id;
    option.textContent =
      `${pet.pet_catalog?.name ?? "Mochipet"} · ${getRarityLabel(pet.rarity)} · Lv ${getPetLevel(pet.level)}`;
    itemPetTarget.append(option);
  }
  if (pets.some((pet) => pet.id === previousPetId)) itemPetTarget.value = previousPetId;
  itemPetOption.firstChild.textContent =
    itemType === "potion" || itemType === "max_potion"
      ? "Heal raid pet "
      : "Use on pet ";
  itemPetTarget.disabled = pets.length === 0;
  return pets;
}

function renderCraftingRecipes() {
  craftingRecipes.replaceChildren();
  for (const recipe of craftingRecipeDefinitions) {
    const card = document.createElement("article");
    card.className = "crafting-recipe";
    const icon = document.createElement("span");
    icon.className = "crafting-recipe-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = recipe.glyph;
    const name = document.createElement("h4");
    name.textContent = recipe.name;
    const cost = document.createElement("p");
    cost.textContent = recipe.costs;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "inventory-action inventory-action--use";
    button.textContent = "Craft";
    button.disabled = !recipe.requires.every(([itemType, quantity]) =>
      inventoryItems.some((item) => item.item_type === itemType && item.quantity >= quantity)
    );
    button.addEventListener("click", () => void craftGameItem(recipe, button));
    card.append(icon, name, cost, button);
    craftingRecipes.append(card);
  }
}

function renderWithdrawalBalances() {
  withdrawalPointsBalance.textContent = (currentPointsBalance + fractionalPointsBalance).toLocaleString(
    undefined,
    { minimumFractionDigits: 0, maximumFractionDigits: 8 },
  );
  withdrawalCoinsBalance.textContent = currentReferralCoinBalance.toLocaleString();
  withdrawalSlipsBalance.textContent = String(
    inventoryItems.find((item) => item.item_type === "withdrawal_slip")?.quantity ?? 0,
  );
  shopWithdrawalCoins.textContent = currentReferralCoinBalance.toLocaleString();
  updateWithdrawalSlipPurchaseAvailability();
}

function updateWithdrawalSlipPurchaseAvailability() {
  const purchaseOptions = [
    [shopBuyOneWithdrawalSlipButton, 3, "Buy 1 slip · 3 coins"],
    [shopBuyTwoWithdrawalSlipsButton, 5, "Buy 2 slips · 5 coins"],
  ];
  for (const [button, cost, label] of purchaseOptions) {
    button.disabled = currentReferralCoinBalance < cost;
    button.textContent = currentReferralCoinBalance < cost ? `Need ${cost} coins` : label;
  }
}

async function buyWithdrawalSlips(bundle, button, statusElement = shopWithdrawalStatus) {
  if (!supabase || !signedInUserId || button.disabled) return;
  button.disabled = true;
  showStatus(statusElement, `Buying ${bundle} withdrawal slip${bundle === 1 ? "" : "s"}…`);
  try {
    const result = await invokeAccountAdmin({
      action: "buy_withdrawal_slips",
      bundle,
    });
    const [balanceLoaded, inventoryLoaded] = await Promise.all([
      refreshWithdrawalBalances(statusElement),
      loadInventory(),
    ]);
    showStatus(
      statusElement,
      `Bought ${result.slips} withdrawal slip${result.slips === 1 ? "" : "s"} for ${bundle === 1 ? 3 : 5} Referral Coins.${balanceLoaded && inventoryLoaded ? "" : " Tap Withdraw again to refresh your balances."}`,
      balanceLoaded && inventoryLoaded ? "success" : "error",
    );
  } catch (error) {
    showStatus(statusElement, error.message, "error");
  } finally {
    updateWithdrawalSlipPurchaseAvailability();
  }
}

async function refreshWithdrawalBalances(statusElement = withdrawalStatus) {
  if (!supabase || !signedInUserId) return false;
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("points_balance, referral_coins")
    .eq("id", signedInUserId)
    .maybeSingle();
  if (error) {
    showStatus(statusElement, `Could not refresh withdrawal balances: ${error.message}`, "error");
    return false;
  }
  if (!profile) {
    showStatus(statusElement, "Your account balance could not be found.", "error");
    return false;
  }
  currentPointsBalance = Number(profile.points_balance);
  currentReferralCoinBalance = Number(profile.referral_coins);
  accountReferralCoins.textContent = Number(profile.referral_coins).toLocaleString();
  referralCoins.textContent = `${Number(profile.referral_coins).toLocaleString()} Referral Coin${Number(profile.referral_coins) === 1 ? "" : "s"}`;
  renderPointsBalance();
  renderWithdrawalBalances();
  updateShopPurchaseAvailability();
  return true;
}

async function loadWithdrawalData() {
  if (!supabase || !signedInUserId) return false;
  try {
    const result = await invokeAccountAdmin({ action: "withdrawal_list" });
    renderWithdrawalHistory(result.requests ?? []);
    return true;
  } catch (error) {
    showStatus(withdrawalStatus, error.message, "error");
    return false;
  }
}

function stopSupportPolling() {
  if (supportChatPollTimer !== null) {
    window.clearInterval(supportChatPollTimer);
    supportChatPollTimer = null;
  }
}

function startSupportPolling() {
  stopSupportPolling();
  supportChatPollTimer = window.setInterval(() => {
    if (!supportChatPanel.hidden) void loadMemberSupportThread();
    if (
      !adminPanel.hidden &&
      document.querySelector("#admin-support-panel") &&
      !document.querySelector("#admin-support-panel").hidden
    ) {
      void loadSupportConversations();
    }
  }, 15_000);
}

function renderSupportMessages(container, messages) {
  container.replaceChildren();
  if (!messages.length) {
    const empty = document.createElement("li");
    empty.className = "support-messages-empty";
    empty.textContent = "No messages yet. Send a message and our team will get back to you.";
    container.append(empty);
    return;
  }
  for (const item of messages) {
    const message = document.createElement("li");
    message.className = `support-message support-message--${item.sender_role === "admin" ? "admin" : "user"}`;
    const sender = document.createElement("strong");
    sender.textContent = item.sender_role === "admin" ? "Mochipets Support" : "You";
    const text = document.createElement("p");
    text.textContent = item.message;
    const time = document.createElement("time");
    time.dateTime = item.created_at;
    time.textContent = new Date(item.created_at).toLocaleString();
    message.append(sender, text, time);
    container.append(message);
  }
  container.scrollTop = container.scrollHeight;
}

async function loadMemberSupportThread() {
  if (!supabase || !signedInUserId) return false;
  const requestId = ++supportThreadRequestId;
  const userId = signedInUserId;
  try {
    const result = await invokeAccountAdmin({ action: "support_get" });
    if (requestId === supportThreadRequestId && signedInUserId === userId && !supportChatPanel.hidden) {
      renderSupportMessages(supportChatMessages, result.messages ?? []);
      showStatus(
        supportChatStatus,
        result.conversation?.status === "closed"
          ? "This conversation is closed. Send a message to reopen it."
          : "",
      );
    }
    return true;
  } catch (error) {
    if (
      requestId === supportThreadRequestId &&
      signedInUserId === userId &&
      !supportChatPanel.hidden
    ) {
      showStatus(supportChatStatus, error.message, "error");
    }
    return false;
  }
}

async function loadSupportConversations() {
  if (!supabase || adminPanel.hidden) return false;
  const requestId = ++supportConversationRequestId;
  try {
    const result = await invokeAccountAdmin({ action: "support_admin_list" });
    if (
      requestId !== supportConversationRequestId ||
      adminPanel.hidden ||
      document.querySelector("#admin-support-panel").hidden
    ) return false;
    adminSupportConversations.replaceChildren();
    const conversations = result.conversations ?? [];
    if (!conversations.length) {
      const empty = document.createElement("li");
      empty.className = "support-messages-empty";
      empty.textContent = "No support messages yet.";
      adminSupportConversations.append(empty);
    }
    for (const conversation of conversations) {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "support-conversation-button";
      button.classList.toggle(
        "is-selected",
        conversation.id === selectedSupportConversationId,
      );
      const title = document.createElement("strong");
      title.textContent =
        conversation.member?.nickname || conversation.member?.email || "Member account";
      const email = document.createElement("span");
      email.className = "support-conversation-email";
      email.textContent = conversation.member?.email ?? "";
      const latest = document.createElement("span");
      latest.className = "support-conversation-preview";
      latest.textContent = conversation.latestMessage?.message ?? "No messages";
      const time = document.createElement("time");
      time.dateTime = conversation.updated_at;
      time.textContent = new Date(conversation.updated_at).toLocaleString();
      button.append(title, email, latest, time);
      button.addEventListener("click", () => {
        selectedSupportConversationId = conversation.id;
        void loadAdminSupportThread();
        void loadSupportConversations();
      });
      item.append(button);
      adminSupportConversations.append(item);
    }
    if (
      selectedSupportConversationId &&
      !conversations.some((conversation) => conversation.id === selectedSupportConversationId)
    ) {
      selectedSupportConversationId = null;
      adminSupportMessages.replaceChildren();
      adminSupportReplyForm.hidden = true;
      adminSupportThreadTitle.textContent = "Select a conversation";
    }
    return true;
  } catch (error) {
    showStatus(adminSupportStatus, error.message, "error");
    return false;
  }
}

async function loadAdminSupportThread() {
  if (!supabase || adminPanel.hidden || !selectedSupportConversationId) return false;
  const requestId = ++adminSupportThreadRequestId;
  const conversationId = selectedSupportConversationId;
  try {
    const result = await invokeAccountAdmin({
      action: "support_admin_thread",
      conversationId,
    });
    if (
      requestId !== adminSupportThreadRequestId ||
      selectedSupportConversationId !== conversationId ||
      adminPanel.hidden
    ) return false;
    adminSupportThreadTitle.textContent =
      result.member?.nickname || result.member?.email || "Support conversation";
    renderSupportMessages(adminSupportMessages, result.messages ?? []);
    adminSupportReplyForm.hidden = false;
    return true;
  } catch (error) {
    showStatus(adminSupportStatus, error.message, "error");
    return false;
  }
}

async function sendSupportMessage(event) {
  event.preventDefault();
  const message = supportChatInput.value.trim();
  if (!message || message.length > 2000) return;
  supportChatSend.disabled = true;
  showStatus(supportChatStatus, "Sending message…");
  try {
    await invokeAccountAdmin({ action: "support_send", message });
    supportChatInput.value = "";
    await loadMemberSupportThread();
    showStatus(supportChatStatus, "Message sent.", "success");
  } catch (error) {
    showStatus(supportChatStatus, error.message, "error");
  } finally {
    supportChatSend.disabled = false;
  }
}

async function sendSupportReply(event) {
  event.preventDefault();
  if (!selectedSupportConversationId) return;
  const message = adminSupportReply.value.trim();
  if (!message || message.length > 2000) return;
  adminSupportSend.disabled = true;
  showStatus(adminSupportStatus, "Sending reply…");
  try {
    await invokeAccountAdmin({
      action: "support_admin_reply",
      conversationId: selectedSupportConversationId,
      message,
    });
    adminSupportReply.value = "";
    await Promise.all([loadAdminSupportThread(), loadSupportConversations()]);
    showStatus(adminSupportStatus, "Reply sent.", "success");
  } catch (error) {
    showStatus(adminSupportStatus, error.message, "error");
  } finally {
    adminSupportSend.disabled = false;
  }
}

function renderPointsHistory(container, entries, includeMember = false) {
  container.replaceChildren();
  if (!entries.length) {
    const emptyState = document.createElement("li");
    emptyState.className = "points-history-empty";
    emptyState.textContent = "No MochiPoints activity recorded yet.";
    container.append(emptyState);
    return;
  }

  for (const entry of entries) {
    const row = document.createElement("li");
    row.className = "points-history-entry";
    const heading = document.createElement("div");
    heading.className = "points-history-entry-heading";
    const note = document.createElement("strong");
    note.textContent = entry.note || "MochiPoints balance adjustment";
    const amount = Number(entry.amount);
    const change = document.createElement("span");
    change.className = amount > 0
      ? "points-history-amount points-history-amount--gain"
      : "points-history-amount points-history-amount--spent";
    change.textContent = `${amount > 0 ? "+" : ""}${amount.toLocaleString()}`;
    heading.append(note, change);

    const details = document.createElement("p");
    details.className = "pet-section-note";
    details.textContent = new Date(entry.created_at).toLocaleString();
    row.append(heading);
    if (includeMember) {
      const member = document.createElement("p");
      member.className = "points-history-member";
      member.textContent = entry.nickname
        ? `${entry.nickname} · ${entry.email}`
        : entry.email || "Account unavailable";
      row.append(member);
    }
    row.append(details);
    container.append(row);
  }
}

async function loadPointsHistory() {
  if (!supabase || !signedInUserId) return false;
  const userId = signedInUserId;
  showStatus(pointsHistoryStatus, "Loading recent point activity…");
  try {
    const { data, error } = await supabase
      .from("point_transactions")
      .select("id, amount, note, created_at")
      .eq("profile_id", userId)
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw error;
    if (signedInUserId !== userId) return false;
    renderPointsHistory(pointsHistoryList, data ?? []);
    showStatus(
      pointsHistoryStatus,
      `${data?.length ?? 0} most recent transaction(s).`,
      "success",
    );
    return true;
  } catch (error) {
    if (signedInUserId === userId) {
      showStatus(pointsHistoryStatus, `Could not load point activity: ${error.message}`, "error");
    }
    return false;
  }
}

async function loadAdminPointsHistory() {
  if (!supabase || adminPanel.hidden) return false;
  const requestId = ++adminPointsHistoryRequestId;
  refreshAdminPointsHistoryButton.disabled = true;
  adminPointsHistoryUser.disabled = true;
  showStatus(adminPointsHistoryStatus, "Loading account point activity…");
  try {
    const result = await invokeAccountAdmin({
      action: "point_history_list",
      userId: adminPointsHistoryUser.value || null,
    });
    if (requestId !== adminPointsHistoryRequestId) return false;
    const selectedUserId = adminPointsHistoryUser.value;
    adminPointsHistoryUser.replaceChildren();
    const allUsersOption = document.createElement("option");
    allUsersOption.value = "";
    allUsersOption.textContent = "All users";
    adminPointsHistoryUser.append(allUsersOption);
    for (const member of result.members ?? []) {
      const option = document.createElement("option");
      option.value = member.id;
      option.textContent = member.nickname
        ? `${member.nickname} · ${member.email}`
        : member.email;
      adminPointsHistoryUser.append(option);
    }
    adminPointsHistoryUser.value = selectedUserId;
    renderPointsHistory(adminPointsHistoryList, result.transactions ?? [], true);
    showStatus(
      adminPointsHistoryStatus,
      `Showing ${result.transactions?.length ?? 0} most recent transaction(s)${
        selectedUserId ? " for this user" : " across all users"
      }.`,
      "success",
    );
    return true;
  } catch (error) {
    if (requestId === adminPointsHistoryRequestId) {
      showStatus(adminPointsHistoryStatus, error.message, "error");
    }
    return false;
  } finally {
    if (requestId === adminPointsHistoryRequestId) {
      refreshAdminPointsHistoryButton.disabled = false;
      adminPointsHistoryUser.disabled = false;
    }
  }
}

function renderWithdrawalHistory(requests) {
  withdrawalHistoryList.replaceChildren();
  if (!requests.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "pet-section-note";
    emptyState.textContent = "No withdrawal requests yet.";
    withdrawalHistoryList.append(emptyState);
    return;
  }
  for (const request of requests) {
    const card = document.createElement("article");
    card.className = "withdrawal-request-card";
    const amount = document.createElement("strong");
    amount.textContent = formatPesos(request.amount_pesos);
    const status = document.createElement("span");
    status.className = `member-state member-state--${request.status}`;
    status.textContent = request.status;
    const details = document.createElement("p");
    details.className = "member-meta";
    details.textContent = `${request.gcash_name} · ${request.gcash_number} · ${new Date(request.created_at).toLocaleDateString()}`;
    card.append(amount, status, details);
    withdrawalHistoryList.append(card);
  }
}

function formatPesos(amount) {
  return Number(amount).toLocaleString("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 0,
  });
}

async function loadGameFeatures() {
  if (!supabase || !signedInUserId) return false;
  try {
    const [expeditionResult, incubationResult, decorResult] = await Promise.all([
      supabase
        .from("pet_expeditions")
        .select("id, owned_pet_id, started_at, completes_at, claimed_at")
        .eq("profile_id", signedInUserId)
        .is("claimed_at", null)
        .maybeSingle(),
      supabase
        .from("pet_incubations")
        .select("id, incubator_type, started_at, completes_at, hatched_at")
        .eq("profile_id", signedInUserId)
        .is("hatched_at", null)
        .maybeSingle(),
      supabase
        .from("pet_home_decor")
        .select("slot, item_type")
        .eq("profile_id", signedInUserId),
    ]);
    for (const result of [expeditionResult, incubationResult, decorResult]) {
      if (result.error) throw result.error;
    }
    activeExpedition = expeditionResult.data;
    activeIncubation = incubationResult.data;
    equippedDecor = decorResult.data ?? [];
    renderGameFeatures();
    return true;
  } catch (error) {
    expeditionStatus.textContent = `Could not load expeditions: ${error.message}`;
    incubationStatus.textContent = `Could not load incubation: ${error.message}`;
    return false;
  }
}

function renderGameActivitySelectors() {
  const previousPetId = expeditionPetSelect.value;
  const idlePets = ownedPetCache.filter((pet) => !pet.is_active);
  expeditionPetSelect.replaceChildren();
  if (!idlePets.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "You need an idle pet";
    expeditionPetSelect.append(option);
  } else {
    for (const pet of idlePets) {
      const option = document.createElement("option");
      option.value = pet.id;
      option.textContent = pet.pet_catalog?.name ?? "Mochipet";
      expeditionPetSelect.append(option);
    }
    if (idlePets.some((pet) => pet.id === previousPetId)) {
      expeditionPetSelect.value = previousPetId;
    }
  }
  expeditionPetSelect.disabled = idlePets.length === 0 || Boolean(activeExpedition);
  renderGameFeatures();
}

function renderGameFeatures() {
  const expeditionPet = ownedPetCache.find((pet) => pet.id === activeExpedition?.owned_pet_id);
  expeditionPetSelect.disabled = Boolean(activeExpedition) ||
    !ownedPetCache.some((pet) => !pet.is_active);
  if (activeExpedition) {
    const ready = Date.now() >= new Date(activeExpedition.completes_at).getTime();
    expeditionAction.textContent = ready ? "Claim expedition rewards" : "Exploring…";
    expeditionAction.disabled = !ready;
    expeditionStatus.textContent = ready
      ? `${expeditionPet?.pet_catalog?.name ?? "Your pet"} is back with supplies!`
      : `${expeditionPet?.pet_catalog?.name ?? "Your pet"} returns ${new Date(activeExpedition.completes_at).toLocaleString()}. Higher affection improves the chance of finding a Moon Crystal.`;
  } else {
    expeditionAction.textContent = "Start 4-hour expedition";
    expeditionAction.disabled = expeditionPetSelect.disabled || !expeditionPetSelect.value;
    expeditionStatus.textContent = "Choose an idle pet to explore.";
  }

  if (activeIncubation) {
    const ready = Date.now() >= new Date(activeIncubation.completes_at).getTime();
    const incubatorNames = {
      basic_incubator: "Basic Incubator",
      cozy_incubator: "Cozy Incubator",
      advanced_incubator: "Advanced Incubator",
    };
    incubationStatus.textContent = ready
      ? "Your egg is ready to hatch!"
      : `${incubatorNames[activeIncubation.incubator_type]} · Hatches ${new Date(activeIncubation.completes_at).toLocaleString()}.`;
    hatchEggButton.hidden = !ready;
    hatchEggButton.disabled = !ready;
  } else {
    incubationStatus.textContent = "No egg is incubating. Craft an egg and incubator to begin.";
    hatchEggButton.hidden = true;
  }

  renderHomeDecor();
}

function renderWorldBoss() {
  const previouslySelected = worldBossPetSelect.value;
  worldBossPetSelect.replaceChildren();

  const state = worldBossState;
  updateOwnedPetFaintedStatus();
  const availablePets = Array.isArray(state?.availablePets) ? state.availablePets : [];
  if (!availablePets.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = state?.joined
      ? "Your pet is fighting"
      : "No unused active pets available";
    worldBossPetSelect.append(option);
  } else {
    for (const pet of availablePets) {
      const option = document.createElement("option");
      option.value = pet.ownedPetId;
      option.textContent = `${pet.petName} · ${pet.rarity}`;
      worldBossPetSelect.append(option);
    }
    if (availablePets.some((pet) => pet.ownedPetId === previouslySelected)) {
      worldBossPetSelect.value = previouslySelected;
    }
  }

  const maxHp = Number(state?.maxHp) || 0;
  const currentHp = Number(state?.currentHp) || 0;
  const selectedPet = availablePets.find((pet) => pet.ownedPetId === worldBossPetSelect.value);
  const selectedOwnedPet = ownedPetCache.find((pet) => pet.id === selectedPet?.ownedPetId);
  const selectedCombatStats = selectedOwnedPet
    ? getPetCombatStats(selectedOwnedPet)
    : null;
  worldBossPetStats.textContent = selectedPet && selectedCombatStats
    ? `${selectedPet.petName} · ATK/hr ${selectedCombatStats.attack} / DEF ${selectedCombatStats.defense} / HP ${selectedCombatStats.maxHp}/${selectedCombatStats.maxHp}`
    : state
      ? "Select an available pet to review its combat stats."
      : "Pet combat stats will appear when the World Boss loads.";
  const healthPercent = maxHp > 0 ? Math.min(100, Math.max(0, currentHp / maxHp * 100)) : 0;
  worldBossHealthBar.style.width = `${healthPercent}%`;
  worldBossHealthBar.parentElement?.setAttribute("aria-valuenow", String(Math.round(healthPercent)));

  if (!state) {
    worldBossAnnouncement.hidden = true;
    document.body.classList.remove(
      "has-world-boss-announcement",
      "has-world-boss-victory",
    );
    worldBossAnnouncementIsVictory = false;
    worldBossAnnouncementDefeatWeek = null;
    if (worldBossAnnouncementTimer !== null) {
      window.clearTimeout(worldBossAnnouncementTimer);
      worldBossAnnouncementTimer = null;
    }
    worldBossAction.disabled = true;
    worldBossOwnedPets.replaceChildren();
    scheduleWorldBossRefresh();
    return;
  }

  if (state.defeated) {
    const defeatWeek = state.weekStartsAt || state.resetsAt || "current";
    if (worldBossAnnouncementDefeatWeek !== defeatWeek) {
      if (worldBossAnnouncementTimer !== null) {
        window.clearTimeout(worldBossAnnouncementTimer);
        worldBossAnnouncementTimer = null;
      }
      const ranks = ["1st", "2nd", "3rd"];
      const leaders = Array.isArray(state.leaderboard) ? state.leaderboard : [];
      const winnerLines = ranks.map((rank, index) => {
        const contributor = leaders[index];
        const nickname =
          typeof contributor?.nickname === "string" && contributor.nickname.trim()
            ? contributor.nickname.trim()
            : "—";
        return `${rank}: ${nickname}`;
      });
      worldBossAnnouncement.textContent = [
        "Mochiland has been successfully defended!",
        "Congratulations to our top 3 Heroes!",
        "",
        ...winnerLines,
      ].join("\n");
      worldBossAnnouncement.hidden = false;
      document.body.classList.add(
        "has-world-boss-announcement",
        "has-world-boss-victory",
      );
      worldBossAnnouncementIsVictory = true;
      worldBossAnnouncementDefeatWeek = defeatWeek;
      worldBossAnnouncementTimer = window.setTimeout(() => {
        worldBossAnnouncement.hidden = true;
        document.body.classList.remove(
          "has-world-boss-announcement",
          "has-world-boss-victory",
        );
        worldBossAnnouncementTimer = null;
        worldBossAnnouncementIsVictory = false;
      }, 20_000);
    }
  } else {
    worldBossAnnouncementDefeatWeek = null;
    if (worldBossAnnouncementWeek !== state.weekStartsAt) {
      worldBossAnnouncementWeek = state.weekStartsAt;
      if (worldBossAnnouncementTimer !== null) {
        window.clearTimeout(worldBossAnnouncementTimer);
      }
      worldBossAnnouncement.textContent =
        "World Boss Mochi Devil appears! Fellow Mochipets, let's join the raid!";
      worldBossAnnouncement.hidden = false;
      document.body.classList.add("has-world-boss-announcement");
      document.body.classList.remove("has-world-boss-victory");
      worldBossAnnouncementIsVictory = false;
      worldBossAnnouncementTimer = window.setTimeout(() => {
        worldBossAnnouncement.hidden = true;
        document.body.classList.remove("has-world-boss-announcement");
        worldBossAnnouncementTimer = null;
      }, 8_000);
    } else if (worldBossAnnouncementIsVictory) {
      if (worldBossAnnouncementTimer !== null) {
        window.clearTimeout(worldBossAnnouncementTimer);
        worldBossAnnouncementTimer = null;
      }
      worldBossAnnouncement.hidden = true;
      document.body.classList.remove(
        "has-world-boss-announcement",
        "has-world-boss-victory",
      );
      worldBossAnnouncementIsVictory = false;
    }
  }
  const resetAt = new Date(state.resetsAt).toLocaleString();
  const hpText = `Boss HP ${currentHp.toLocaleString()}/${maxHp.toLocaleString()} · Resets ${resetAt}`;
  if (state.defeated) {
    const firstPlacePrize = state.rank === 1 ? " plus an SSS Syringe" : "";
    worldBossStatus.textContent = state.rewardPoints > 0
      ? `Boss defeated! You placed #${state.rank} and won ${Number(state.rewardPoints).toLocaleString()} MochiPoints${firstPlacePrize}${state.bossCoinAwarded ? " plus a Mochi Boss Coin" : ""}. ${hpText}`
      : state.rank
        ? `Boss defeated. You placed #${state.rank}; participants outside the top 3 receive 50 MochiPoints. ${hpText}`
        : `The World Boss was defeated. Join next week to compete for the top 3 rewards. ${hpText}`;
  } else if (state.joined) {
    worldBossStatus.textContent =
      `${hpText} · Your pet is fighting continuously and has dealt ${Number(state.userDamage).toLocaleString()} damage.`;
  } else {
    worldBossStatus.textContent =
      `${hpText} · ${
        availablePets.length
          ? "Send an unused active pet."
            : "No unused active pets remain; activate another pet, revive a fainted pet with a Revive Pill, or join next week."
      } Pets deal damage continuously.`;
  }

  worldBossPetSelect.disabled = state.joined || state.defeated || availablePets.length === 0;
  worldBossAction.hidden = state.defeated || state.joined;
  worldBossAction.disabled = state.joined || state.defeated || availablePets.length === 0;
  worldBossAction.textContent = availablePets.length ? "Join the fight" : "No eligible pet";

  worldBossOwnedPets.replaceChildren();
  const userPets = Array.isArray(state.userPets) ? state.userPets : [];
  const revivePills = Number(
    inventoryItems.find((item) => item.item_type === "revive_pill")?.quantity ?? 0,
  );
  for (const pet of userPets) {
    const row = document.createElement("li");
    const details = document.createElement("span");
    const raidStatus = pet.fainted
      ? " · Fainted"
      : state.defeated
        ? " · Raid ended"
        : pet.fighting
          ? " · Fighting"
          : " · Reserve";
    details.textContent =
      `${pet.petName} · ${pet.rarity} · HP ${pet.currentHp}/${pet.maxHp} · ATK/hr ${pet.attack} / DEF ${pet.defense} · ${Number(pet.damage).toLocaleString()} dmg${raidStatus}`;
    row.append(details);
    if (pet.fainted) {
      const reviveButton = document.createElement("button");
      reviveButton.type = "button";
      reviveButton.className = "inventory-action inventory-action--use";
      reviveButton.textContent = "Revive with pill";
      reviveButton.disabled =
        revivePills < 1 || !pet.ownedPetId;
      reviveButton.addEventListener("click", () => {
        void reviveOwnedPet(pet.ownedPetId, reviveButton);
      });
      row.append(reviveButton);
    }
    worldBossOwnedPets.append(row);
  }
  if (!userPets.length) {
    const empty = document.createElement("li");
    empty.textContent = "You have not sent a pet to this raid yet.";
    worldBossOwnedPets.append(empty);
  }

  const participants = state.participants ?? [];
  worldBossParticipantCount.textContent = String(participants.length);
  worldBossParticipants.replaceChildren();
  for (const participant of participants) {
    const row = document.createElement("li");
    const raider = document.createElement("span");
    raider.textContent =
      `${participant.nickname}'s ${participant.petName}`;
    const damage = document.createElement("strong");
    damage.textContent = `${Number(participant.damage).toLocaleString()} dmg`;
    row.append(raider, damage);
    worldBossParticipants.append(row);
  }
  if (!participants.length) {
    const empty = document.createElement("li");
    empty.textContent = "No challengers yet.";
    worldBossParticipants.append(empty);
  }

  worldBossLeaderboard.replaceChildren();
  for (const [index, contributor] of (state.leaderboard ?? []).entries()) {
    const row = document.createElement("li");
    const pet = document.createElement("span");
    pet.textContent =
      `${contributor.nickname} · ${contributor.petCount} raid pet(s)`;
    const damage = document.createElement("strong");
    damage.textContent = `${Number(contributor.damage).toLocaleString()} dmg`;
    row.append(pet, damage);
    worldBossLeaderboard.append(row);
  }
  if (!state.leaderboard?.length) {
    const empty = document.createElement("li");
    empty.textContent = "No challengers yet.";
    worldBossLeaderboard.append(empty);
  }
  scheduleWorldBossRefresh();
}

function scheduleWorldBossRefresh() {
  if (worldBossPollTimer !== null) {
    window.clearTimeout(worldBossPollTimer);
    worldBossPollTimer = null;
  }
  if (!worldBossDialog.open || !worldBossState || worldBossState.defeated) return;

  const attackAt = Date.parse(worldBossState.nextAttackAt);
  if (!Number.isFinite(attackAt)) return;
  worldBossPollTimer = window.setTimeout(() => {
    worldBossPollTimer = null;
    void loadWorldBoss();
  }, Math.max(1_000, attackAt - Date.now() + 1_000));
}

async function loadAdminWorldBoss(statusMessage = "", statusKind = "") {
  if (!supabase || adminPanel.hidden) return false;
  try {
    const state = await invokeAccountAdmin({ action: "world_boss_admin_state" });
    const resetAt = new Date(state.resetsAt).toLocaleString();
    adminWorldBossCurrent.textContent =
      `Current UTC raid: ${Number(state.currentHp).toLocaleString()} / ${Number(state.maxHp).toLocaleString()} HP · Resets ${resetAt} · ${state.defeated ? "Defeated" : "Active"}`;
    adminWorldBossAttackEnabled.checked = Boolean(state.normalAttackEnabled);
    adminWorldBossAttackInterval.value = String(state.normalAttackIntervalMinutes);
    adminWorldBossAttackBasePercent.value = String(state.normalAttackBaseDamagePercent);
    adminWorldBossAttackMinPercent.value = String(state.normalAttackMinDamagePercent);
    adminWorldBossEarthquakeEnabled.checked = Boolean(state.earthquakeEnabled);
    adminWorldBossEarthquakeTrigger.value = String(state.earthquakeTriggerPercent);
    adminWorldBossEarthquakeBasePercent.value = String(state.earthquakeBaseDamagePercent);
    adminWorldBossEarthquakeMinPercent.value = String(state.earthquakeMinDamagePercent);
    adminWorldBossReopen.disabled = !state.defeated;
    adminWorldBossSubtract.disabled = state.defeated;
    adminWorldBossAdd.disabled = state.defeated;
    adminWorldBossAttackNow.disabled = state.defeated;
    adminWorldBossEarthquakeNow.disabled = state.defeated || state.earthquakeTriggered;
    adminWorldBossSaveControls.disabled = false;
    if (statusMessage) showStatus(adminWorldBossStatus, statusMessage, statusKind);
    return true;
  } catch (error) {
    adminWorldBossCurrent.textContent = "Could not load current World Boss.";
    showStatus(adminWorldBossStatus, error.message, "error");
    return false;
  }
}

async function saveWorldBossControls() {
  if (!supabase || adminWorldBossRequestInFlight) return;

  const settings = {
    normalAttackEnabled: adminWorldBossAttackEnabled.checked,
    normalAttackIntervalMinutes: Number(adminWorldBossAttackInterval.value),
    normalAttackBaseDamagePercent: Number(adminWorldBossAttackBasePercent.value),
    normalAttackMinDamagePercent: Number(adminWorldBossAttackMinPercent.value),
    earthquakeEnabled: adminWorldBossEarthquakeEnabled.checked,
    earthquakeTriggerPercent: Number(adminWorldBossEarthquakeTrigger.value),
    earthquakeBaseDamagePercent: Number(adminWorldBossEarthquakeBasePercent.value),
    earthquakeMinDamagePercent: Number(adminWorldBossEarthquakeMinPercent.value),
  };
  const integerSettings = [
    [settings.normalAttackIntervalMinutes, 1, 1440],
    [settings.normalAttackBaseDamagePercent, 1, 100],
    [settings.normalAttackMinDamagePercent, 1, 100],
    [settings.earthquakeTriggerPercent, 1, 100],
    [settings.earthquakeBaseDamagePercent, 1, 100],
    [settings.earthquakeMinDamagePercent, 1, 100],
  ];
  if (
    integerSettings.some(
      ([value, min, max]) => !Number.isSafeInteger(value) || value < min || value > max,
    ) ||
    settings.normalAttackMinDamagePercent > settings.normalAttackBaseDamagePercent ||
    settings.earthquakeMinDamagePercent > settings.earthquakeBaseDamagePercent
  ) {
    showStatus(
      adminWorldBossStatus,
      "Use whole-number percentages from 1 to 100, ensure each minimum is no greater than its base, and set the interval from 1 to 1,440 minutes.",
      "error",
    );
    return;
  }

  adminWorldBossRequestInFlight = true;
  adminWorldBossSaveControls.disabled = true;
  showStatus(adminWorldBossStatus, "Saving boss attack and skill settings…");
  try {
    await invokeAccountAdmin({
      action: "world_boss_admin_settings",
      settings,
    });
    await loadAdminWorldBoss(
      "Attack and skill settings saved for this UTC week's boss.",
      "success",
    );
    if (worldBossDialog.open) await loadWorldBoss();
  } catch (error) {
    showStatus(adminWorldBossStatus, error.message, "error");
    await loadAdminWorldBoss();
  } finally {
    adminWorldBossRequestInFlight = false;
  }
}

async function triggerWorldBossControl(action) {
  if (!supabase || adminWorldBossRequestInFlight) return;

  adminWorldBossRequestInFlight = true;
  adminWorldBossAttackNow.disabled = true;
  adminWorldBossEarthquakeNow.disabled = true;
  showStatus(
    adminWorldBossStatus,
    action === "world_boss_admin_attack_now"
      ? "Triggering a boss attack…"
      : "Using Earthquake…",
  );
  try {
    await invokeAccountAdmin({ action });
    await loadAdminWorldBoss(
      action === "world_boss_admin_attack_now"
        ? "Boss attack triggered."
        : "Earthquake used. It cannot be used again this raid.",
      "success",
    );
    if (worldBossDialog.open) await loadWorldBoss();
  } catch (error) {
    showStatus(adminWorldBossStatus, error.message, "error");
    await loadAdminWorldBoss();
  } finally {
    adminWorldBossRequestInFlight = false;
  }
}

async function adjustWorldBossHp(direction) {
  if (!supabase || adminWorldBossRequestInFlight) return;
  const amount = Number(adminWorldBossAmount.value);
  if (!Number.isSafeInteger(amount) || amount < 1 || amount > 100000) {
    showStatus(adminWorldBossStatus, "Enter an HP adjustment from 1 to 100,000.", "error");
    return;
  }

  adminWorldBossRequestInFlight = true;
  adminWorldBossSubtract.disabled = true;
  adminWorldBossAdd.disabled = true;
  adminWorldBossReopen.disabled = true;
  showStatus(adminWorldBossStatus, direction < 0 ? "Subtracting boss HP…" : "Adding boss HP…");
  try {
    const state = await invokeAccountAdmin({
      action: "world_boss_admin_adjust",
      amount: direction * amount,
    });
    adminWorldBossAmount.value = "";
    await loadAdminWorldBoss(
      state.defeated
        ? "Boss defeated. Normal raid rewards will be distributed."
        : `Boss HP adjusted to ${Number(state.currentHp).toLocaleString()}.`,
      "success",
    );
    if (worldBossDialog.open) await loadWorldBoss();
  } catch (error) {
    showStatus(adminWorldBossStatus, error.message, "error");
    await loadAdminWorldBoss();
  } finally {
    adminWorldBossRequestInFlight = false;
  }
}

async function reopenWorldBoss() {
  if (!supabase || adminWorldBossRequestInFlight) return;
  if (!window.confirm("Reopen the raid as a fresh round? Everyone must join again. Previous rewards are not reversed; this new round can pay rewards again.")) {
    return;
  }

  adminWorldBossRequestInFlight = true;
  adminWorldBossReopen.disabled = true;
  adminWorldBossSubtract.disabled = true;
  adminWorldBossAdd.disabled = true;
  showStatus(adminWorldBossStatus, "Reopening raid…");
  try {
    await invokeAccountAdmin({ action: "world_boss_admin_reopen" });
    await loadAdminWorldBoss("Raid reopened at full HP. The UTC reset time is unchanged.", "success");
    if (worldBossDialog.open) await loadWorldBoss();
  } catch (error) {
    showStatus(adminWorldBossStatus, error.message, "error");
    await loadAdminWorldBoss();
  } finally {
    adminWorldBossRequestInFlight = false;
  }
}

async function loadWorldBoss() {
  if (!supabase || !signedInUserId) return false;
  try {
    const previousReward = Number(worldBossState?.rewardPoints) || 0;
    worldBossState = await invokeAccountAdmin({ action: "world_boss_state" });
    renderWorldBoss();
    if (petInfoDialog.open && petInfoOwnedPetId) {
      const selectedPet = ownedPetCache.find((pet) => pet.id === petInfoOwnedPetId);
      if (selectedPet) renderPetInfo(selectedPet);
    }
    if (Number(worldBossState.rewardPoints) > previousReward) {
      await Promise.all([
        refreshWithdrawalBalances(withdrawalStatus),
        loadInventory(),
      ]);
    }
    return true;
  } catch (error) {
    worldBossStatus.textContent = `Could not load the World Boss: ${error.message}`;
    return false;
  }
}

async function joinWorldBoss() {
  if (worldBossAction.disabled || !worldBossPetSelect.value) return;
  worldBossAction.disabled = true;
  worldBossStatus.textContent = "Sending your pet into battle…";
  try {
    worldBossState = await invokeAccountAdmin({
      action: "join_world_boss",
      ownedPetId: worldBossPetSelect.value,
    });
    renderWorldBoss();
  } catch (error) {
    worldBossStatus.textContent = error.message;
    await loadWorldBoss();
  }
}

async function reviveOwnedPet(ownedPetId, button) {
  if (button.disabled || !ownedPetId) return;
  button.disabled = true;
  worldBossStatus.textContent = "Using a Revive Pill…";
  petEarningsStatus.textContent = "Using a Revive Pill…";
  try {
    worldBossState = await invokeAccountAdmin({
      action: "use_world_boss_revive_pill",
      ownedPetId,
    });
    await Promise.all([loadInventory(), loadOwnedPets()]);
    renderWorldBoss();
    petEarningsStatus.textContent = "Your pet has been revived and can earn MochiPoints again.";
  } catch (error) {
    worldBossStatus.textContent = error.message;
    petEarningsStatus.textContent = error.message;
    await loadWorldBoss();
  }
}

function renderGameActivityTimers() {
  if (!activeExpedition && !activeIncubation) return;
  renderGameFeatures();
}

function renderHomeDecor() {
  const decorNames = {
    bed: "Bed",
    toy: "Toy",
    room: "Room",
  };
  const itemNames = {
    decor_soft_bed: "Soft Pet Bed",
    decor_plush_toy: "Plush Toy",
    decor_star_lamp: "Star Lamp",
  };
  homeDecorList.replaceChildren();
  for (const slot of ["bed", "toy", "room"]) {
    const equipped = equippedDecor.find((item) => item.slot === slot);
    const entry = document.createElement("div");
    entry.className = "home-decor-slot";
    const label = document.createElement("strong");
    label.textContent = decorNames[slot];
    const value = document.createElement("span");
    value.textContent = equipped ? itemNames[equipped.item_type] : "Empty";
    entry.append(label, value);
    homeDecorList.append(entry);
  }
}

async function craftGameItem(recipe, button) {
  button.disabled = true;
  craftingStatus.textContent = `Crafting ${recipe.name}…`;
  try {
    const result = await invokeAccountAdmin({ action: "craft_item", recipe: recipe.id });
    const [inventoryLoaded] = await Promise.all([loadInventory(), loadGameFeatures()]);
    craftingStatus.textContent = inventoryLoaded
      ? `Crafted ${result.itemName}.`
      : `${result.itemName} crafted. Reload to refresh your bag.`;
  } catch (error) {
    craftingStatus.textContent = error.message;
    renderCraftingRecipes();
  }
}

async function handleExpeditionAction() {
  if (expeditionAction.disabled) return;
  expeditionAction.disabled = true;
  try {
    if (activeExpedition) {
      const result = await invokeAccountAdmin({
        action: "claim_expedition",
        expeditionId: activeExpedition.id,
      });
      await Promise.all([loadInventory(), loadGameFeatures(), loadOwnedPets()]);
      const rewardText = (result.rewards ?? [])
        .map((reward) => `${reward.quantity} ${reward.name}`)
        .join(", ");
      expeditionStatus.textContent = `Expedition complete! Found ${rewardText}.`;
    } else {
      const result = await invokeAccountAdmin({
        action: "start_expedition",
        ownedPetId: expeditionPetSelect.value,
      });
      activeExpedition = result;
      await Promise.all([loadGameFeatures(), loadOwnedPets()]);
    }
  } catch (error) {
    expeditionStatus.textContent = error.message;
    renderGameFeatures();
  }
}

async function startEggIncubation() {
  if (!window.confirm("Use one Common Egg and the selected incubator?")) return;
  inventoryUseButton.disabled = true;
  try {
    const result = await invokeAccountAdmin({
      action: "start_incubation",
      incubatorType: incubatorChoice.value,
    });
    await Promise.all([loadInventory(), loadGameFeatures()]);
    inventoryStatus.textContent = `Incubation started. Your egg will be ready ${new Date(result.completesAt).toLocaleString()}.`;
  } catch (error) {
    inventoryStatus.textContent = error.message;
    renderInventory();
  }
}

async function hatchIncubatedEgg() {
  if (!activeIncubation || hatchEggButton.disabled) return;
  hatchEggButton.disabled = true;
  incubationStatus.textContent = "Hatching your egg…";
  try {
    const result = await invokeAccountAdmin({
      action: "hatch_egg",
      incubationId: activeIncubation.id,
    });
    await Promise.all([loadOwnedPets(), loadGameFeatures(), refreshPetEarnings()]);
    incubationStatus.textContent = `Your egg hatched into a Common ${result.petName}!`;
  } catch (error) {
    incubationStatus.textContent = error.message;
    await loadGameFeatures();
  }
}

async function careForPet(item) {
  const ownedPetId = carePetTarget.value;
  if (!ownedPetId) return;
  inventoryUseButton.disabled = true;
  try {
    const result = await invokeAccountAdmin({
      action: "care_pet",
      ownedPetId,
      itemType: item.item_type,
    });
    await Promise.all([loadInventory(), loadOwnedPets()]);
    inventoryStatus.textContent = `${item.name} used. Pet affection is now ${result.affection}/100.`;
  } catch (error) {
    inventoryStatus.textContent = error.message;
    renderInventory();
  }
}

async function equipDecor(item) {
  inventoryUseButton.disabled = true;
  try {
    const result = await invokeAccountAdmin({
      action: "equip_decor",
      itemType: item.item_type,
    });
    await Promise.all([loadInventory(), loadGameFeatures()]);
    inventoryStatus.textContent = `${result.itemName} equipped in your home.`;
  } catch (error) {
    inventoryStatus.textContent = error.message;
    renderInventory();
  }
}

async function useSelectedInventoryItem() {
  if (inventoryUseButton.disabled) return;
  const item = inventoryItems.find((entry) => entry.item_type === selectedInventoryItemType);
  if (!item) return;
  if (item.item_type === "referred_common_gift_box") {
    await useReferredGiftBox();
  } else if (item.item_type === "welcome_gift_box") {
    await useWelcomeGiftBox();
  } else if (item.item_type === "common_egg") {
    await startEggIncubation();
  } else if (item.item_type.startsWith("syringe_")) {
    await hatchEggWithSyringe(item);
  } else if (item.item_type === "mochi_bun") {
    await useMochiBun();
  } else if (item.item_type === "mochi_treat" || item.item_type === "grooming_brush") {
    await careForPet(item);
  } else if (item.item_type.startsWith("decor_")) {
    await equipDecor(item);
  } else if (item.item_type === "referral_coin") {
    await redeemReferralCoin();
  } else if (
    item.item_type === "potion" ||
    item.item_type === "max_potion" ||
    item.item_type === "mochi_candy" ||
    item.item_type === "mochi_large_candy" ||
    item.item_type === "damage_juice" ||
    item.item_type === "strengthening_juice" ||
    item.item_type === "hp_juice" ||
    item.item_type === "forbidden_pill"
  ) {
    await useCombatItem(item);
  }
}

async function useCombatItem(item) {
  const ownedPetId = itemPetTarget.value;
  const pet = ownedPetCache.find((entry) => entry.id === ownedPetId);
  if (!pet) return;
  inventoryUseButton.disabled = true;
  inventoryStatus.textContent = `Using ${item.name} on ${pet.pet_catalog?.name ?? "your pet"}…`;
  try {
    const result = await invokeAccountAdmin({
      action: "use_combat_item",
      ownedPetId,
      itemType: item.item_type,
    });
    const [inventoryLoaded, petsLoaded, worldBossLoaded] = await Promise.all([
      loadInventory(),
      loadOwnedPets(),
      loadWorldBoss(),
    ]);
    const refreshed = inventoryLoaded && petsLoaded && worldBossLoaded;
    inventoryStatus.textContent = refreshed
      ? result.message
      : `${result.message} Some details did not refresh; reload to check.`;
  } catch (error) {
    inventoryStatus.textContent = error.message;
    await loadWorldBoss();
    renderInventory();
  } finally {
    inventoryUseButton.disabled = false;
    renderInventory();
  }
}

async function redeemReferralCoin() {
  inventoryUseButton.disabled = true;
  inventoryStatus.textContent = "Redeeming Referral Coin…";
  try {
    const result = await invokeAccountAdmin({ action: "redeem_referral_coin" });
    const [inventoryLoaded, balancesLoaded] = await Promise.all([
      loadInventory(),
      refreshWithdrawalBalances(),
    ]);
    inventoryStatus.textContent = inventoryLoaded && balancesLoaded
      ? `Redeemed 1 Referral Coin. Your balance is now ${result.referralCoins}.`
      : "Referral Coin redeemed. Reload to refresh your inventory and balance.";
  } catch (error) {
    inventoryStatus.textContent = error.message;
    renderInventory();
  } finally {
    inventoryUseButton.disabled = false;
    renderInventory();
  }
}

async function hatchEggWithSyringe(item) {
  const rarityNames = {
    syringe_sss: "Godly",
    syringe_s: "Mythical",
    syringe_a: "Epic",
    syringe_b: "Rare",
    syringe_c: "Uncommon",
    syringe_d: "Common",
  };
  const rarity = rarityNames[item.item_type];
  const confirmation = rarity
    ? `Use one ${item.name} and one Common Egg to hatch a random ${rarity} pet now?`
    : "";
  if (!rarity || !window.confirm(confirmation)) {
    return;
  }

  inventoryUseButton.disabled = true;
  inventoryStatus.textContent = `Hatching a random ${rarity} pet…`;
  try {
    const result = await invokeAccountAdmin({
      action: "hatch_with_syringe",
      syringeType: item.item_type,
    });
    const [inventoryLoaded, petsLoaded] = await Promise.all([
      loadInventory(),
      loadOwnedPets(),
    ]);
    await refreshPetEarnings();
    inventoryStatus.textContent = inventoryLoaded && petsLoaded
      ? `Your egg hatched into a ${getRarityLabel(result.rarity)} ${result.petName}!`
      : `${result.petName} hatched, but some details did not refresh. Reload to check your pet and inventory.`;
  } catch (error) {
    inventoryStatus.textContent = error.message;
    renderInventory();
  } finally {
    inventoryUseButton.disabled = false;
    renderInventory();
  }
}

async function useMochiBun() {
  const ownedPetId = boostPetTarget.value;
  const pet = ownedPetCache.find((entry) => entry.id === ownedPetId && entry.is_active);
  if (!pet) return;
  const petName = pet.pet_catalog?.name ?? "your active pet";
  const confirmation =
    `Use one Mochi Bun on ${petName}? Its earnings will be doubled for 20 minutes.`;
  if (!window.confirm(confirmation)) {
    return;
  }

  inventoryUseButton.disabled = true;
  inventoryStatus.textContent = `Using Mochi Bun on ${petName}…`;
  try {
    const result = await invokeAccountAdmin({
      action: "use_mochi_bun",
      ownedPetId,
    });
    await Promise.all([loadInventory(), loadOwnedPets(), refreshPetEarnings()]);
    inventoryStatus.textContent = `${result.petName} earns 2× MochiPoints until ${new Date(result.boostUntil).toLocaleTimeString()}.`;
  } catch (error) {
    inventoryStatus.textContent = error.message;
    renderInventory();
  } finally {
    inventoryUseButton.disabled = false;
    renderInventory();
  }
}

async function useReferredGiftBox(button = inventoryUseButton) {
  if (button.disabled) return;
  if (!window.confirm("Use this Referred Gift Box to receive one random Common pet?")) return;

  button.disabled = true;
  inventoryStatus.textContent = "Using gift box…";
  try {
    const result = await invokeAccountAdmin({ action: "open_gift" });
    const [inventoryLoaded] = await Promise.all([
      loadInventory(),
      loadOwnedPets(),
      refreshPetEarnings(),
      loadGameFeatures(),
    ]);
    inventoryStatus.textContent =
      inventoryLoaded
        ? `Gift box used! You received one random Common ${result.petName}.`
        : "Gift box used, but inventory could not refresh. Reload to check.";
  } catch (error) {
    inventoryStatus.textContent = error.message;
    button.disabled = false;
  }
}

async function useWelcomeGiftBox(button = inventoryUseButton) {
  if (button.disabled) return;
  if (
    !window.confirm(
      "Open your Welcome Gift Box for 1 Common Egg, 1 A-rank Syringe, 10 Mochi Buns, 5 Moon Crystals, and 2 random Common pets?",
    )
  ) return;

  button.disabled = true;
  inventoryStatus.textContent = "Opening Welcome Gift Box…";
  try {
    const result = await invokeAccountAdmin({ action: "open_welcome_gift" });
    const [inventoryLoaded, petsLoaded] = await Promise.all([
      loadInventory(),
      loadOwnedPets(),
      loadGameFeatures(),
    ]);
    await refreshPetEarnings();
    inventoryStatus.textContent = inventoryLoaded && petsLoaded
      ? `Welcome Gift Box opened! You received 1 Common Egg, 1 A-rank Syringe, 10 Mochi Buns, 5 Moon Crystals, and ${result.pets.length} random Common pets.`
      : "Welcome Gift Box opened, but some details did not refresh. Reload to check your inventory and pets.";
  } catch (error) {
    inventoryStatus.textContent = error.message;
  } finally {
    button.disabled = false;
    renderInventory();
  }
}

async function deleteInventoryItem(button = inventoryDeleteButton) {
  const item = inventoryItems.find((entry) => entry.item_type === selectedInventoryItemType);
  if (!item || button.disabled) return;
  if (!window.confirm(`Delete one ${item.name}? The rest of the stack will stay in your bag.`)) return;

  button.disabled = true;
  inventoryUseButton.disabled = true;
  inventoryStatus.textContent = `Deleting one ${item.name}…`;
  try {
    await invokeAccountAdmin({
      action: "delete_inventory_item",
      itemType: item.item_type,
    });
    const inventoryLoaded = await loadInventory();
    inventoryStatus.textContent = inventoryLoaded
      ? `One ${item.name} deleted.`
      : "Item deleted, but inventory could not refresh. Reload to check.";
  } catch (error) {
    inventoryStatus.textContent = error.message;
    button.disabled = false;
    inventoryUseButton.disabled = false;
  }
}

async function purchasePet(pet, button) {
  if (button.disabled) return;
  const price = formatListingPrice(pet);
  if (
    !window.confirm(
      `Buy ${pet.name} for ${price}?`,
    )
  ) {
    return;
  }

  button.disabled = true;
  showStatus(petShopStatus, `Buying ${pet.name}…`);
  try {
    const result = await invokeAccountAdmin({ action: "purchase", petId: pet.id });
    currentPointsBalance = Number(result.balance);
    currentReferralCoinBalance = Number(result.referralCoins);
    renderPointsBalance();
    const [shopLoaded, collectionLoaded, inventoryLoaded, balancesLoaded] = await Promise.all([
      loadPetShop(),
      loadOwnedPets(),
      loadInventory(),
      refreshWithdrawalBalances(petShopStatus),
    ]);
    await refreshPetEarnings();
    showStatus(
      petShopStatus,
      shopLoaded && collectionLoaded && inventoryLoaded && balancesLoaded
        ? `${pet.name} added to your collection.`
        : "Purchase completed, but your pet views could not refresh. Reload the page to check.",
      shopLoaded && collectionLoaded && inventoryLoaded && balancesLoaded ? "success" : "error",
    );
  } catch (error) {
    showStatus(petShopStatus, error.message, "error");
    button.disabled = false;
  }
}

async function setPetActive(ownedPet, isActive, button) {
  if (button.disabled) return;
  button.disabled = true;
  showStatus(activePetStatus, isActive ? "Activating your Mochipet…" : "Setting your Mochipet idle…");
  try {
    const result = await invokeAccountAdmin({
      action: isActive ? "activate" : "deactivate",
      ownedPetId: ownedPet.id,
    });
    const [loaded] = await Promise.all([loadOwnedPets(), refreshPetEarnings()]);
    if (!loaded) {
      showStatus(
        activePetStatus,
        isActive ? "Pet activated. Reload to refresh your collection." : "Pet set idle. Reload to refresh your collection.",
        "success",
      );
    } else {
      activePetCount = Number(result.activeCount);
    }
  } catch (error) {
    showStatus(activePetStatus, error.message, "error");
    button.disabled = false;
  }
}

async function sellPet(ownedPet, button) {
  if (button.disabled) return;
  const pet = ownedPet.pet_catalog;
  const displayedSalePrice = Number(pet.price_points) / 2;
  if (
    !window.confirm(
      `Sell ${pet.name} back to the shop for half its current price (currently ${displayedSalePrice.toLocaleString(undefined, { maximumFractionDigits: 2 })} MochiPoints)? The pet will be removed from your collection.`,
    )
  ) {
    return;
  }

  button.disabled = true;
  showStatus(activePetStatus, `Selling ${pet.name}…`);
  try {
    const result = await invokeAccountAdmin({
      action: "sell",
      ownedPetId: ownedPet.id,
    });
    currentPointsBalance = Number(result.balance);
    fractionalPointsBalance = Number(result.fractional ?? 0);
    renderPointsBalance();

    const [shopLoaded, collectionLoaded] = await Promise.all([loadPetShop(), loadOwnedPets()]);
    const earningsLoaded = await refreshPetEarnings();
    const salePrice = Number(result.saleAmount);
    const message = `${pet.name} sold for ${salePrice.toLocaleString(undefined, { maximumFractionDigits: 2 })} MochiPoints.`;
    showStatus(
      activePetStatus,
      shopLoaded && collectionLoaded && earningsLoaded
        ? message
        : `${message} Reload to refresh your shop, collection, and balance.`,
      shopLoaded && collectionLoaded && earningsLoaded ? "success" : "error",
    );
  } catch (error) {
    showStatus(activePetStatus, error.message, "error");
    button.disabled = false;
  }
}

async function mergePets(firstPet, secondPet, button) {
  if (button.disabled) return;
  const rarity = getRarityLabel(firstPet.rarity);
  const nextRarity = getRarityLabel(
    {
      common: "uncommon",
      uncommon: "rare",
      rare: "epic",
      epic: "legendary",
      legendary: "mythical",
      mythical: "godly",
    }[firstPet.rarity],
  );
  const petName = firstPet.pet_catalog.name;
  if (
    !window.confirm(
      `Merge these two idle ${rarity} ${petName} pets into one ${nextRarity} pet? Both pets will be consumed. Any saved fractional earnings will be added to your MochiPoints.`,
    )
  ) {
    return;
  }

  button.disabled = true;
  showStatus(activePetStatus, `Merging ${petName} pets…`);
  try {
    const result = await invokeAccountAdmin({
      action: "merge",
      ownedPetId: firstPet.id,
      partnerPetId: secondPet.id,
    });
    currentPointsBalance = Number(result.balance);
    fractionalPointsBalance = Number(result.fractional ?? 0);
    renderPointsBalance();

    const collectionLoaded = await loadOwnedPets();
    await refreshPetEarnings();
    showStatus(
      activePetStatus,
      collectionLoaded
        ? `Two ${rarity} ${petName} pets evolved into one ${getRarityLabel(result.rarity)} ${petName}!`
        : "Merge completed, but your collection could not refresh. Reload to check your pets.",
      collectionLoaded ? "success" : "error",
    );
  } catch (error) {
    showStatus(activePetStatus, error.message, "error");
    button.disabled = false;
  }
}

function createMemberCard(member) {
  const card = document.createElement("article");
  card.className = "member-card";

  const email = document.createElement("p");
  email.className = "member-email";
  email.textContent = member.email;

  const referrer = document.createElement("p");
  referrer.className = "member-meta";
  referrer.textContent = member.referrer
    ? `Referred by: ${member.referrer.nickname || member.referrer.email}`
    : "Referred by: None";
  card.append(email, referrer);

  if (member.status === "pending") {
    if (member.paymentProofUrl) {
      const proofLink = document.createElement("a");
      proofLink.className = "proof-review-link";
      proofLink.href = member.paymentProofUrl;
      proofLink.target = "_blank";
      proofLink.rel = "noopener noreferrer";
      proofLink.textContent = "Review payment proof";
      card.append(proofLink);
    } else {
      const proofStatus = document.createElement("p");
      proofStatus.className = "member-meta";
      proofStatus.textContent = "No payment proof submitted";
      card.append(proofStatus);
    }
  }

  const points = document.createElement("p");
  points.className = "member-points";
  points.textContent = `${Number(member.points_balance).toLocaleString()} MochiPoints`;

  const meta = document.createElement("div");
  meta.className = "member-meta";

  const status = document.createElement("span");
  status.className = `member-state member-state--${member.status}`;
  status.textContent = member.status;

  const created = document.createElement("time");
  created.dateTime = member.created_at;
  created.textContent = new Date(member.created_at).toLocaleDateString();
  meta.append(status, created);

  const actions = document.createElement("div");
  actions.className = "member-actions";

  if (member.status !== "approved") {
    const approveButton = document.createElement("button");
    approveButton.className = "member-action member-action--approve";
    approveButton.type = "button";
    approveButton.textContent = member.status === "banned" ? "Unban & approve" : "Approve";
    approveButton.addEventListener("click", () => updateMember(member, "approve", approveButton));
    actions.append(approveButton);
  }

  if (member.status === "approved") {
    const banButton = document.createElement("button");
    banButton.className = "member-action";
    banButton.type = "button";
    banButton.textContent = "Ban";
    banButton.addEventListener("click", () => updateMember(member, "ban", banButton));
    actions.append(banButton);
  }

  const deleteButton = document.createElement("button");
  deleteButton.className = "member-action member-action--delete";
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => updateMember(member, "delete", deleteButton));
  actions.append(deleteButton);

  const pointsForm = document.createElement("form");
  pointsForm.className = "member-points-form";

  const pointsInput = document.createElement("input");
  pointsInput.className = "member-points-input";
  pointsInput.type = "number";
  pointsInput.min = "1";
  pointsInput.max = "2147483647";
  pointsInput.step = "1";
  pointsInput.inputMode = "numeric";
  pointsInput.placeholder = "Points to add";
  pointsInput.setAttribute("aria-label", `Points to add to ${member.email}`);
  pointsInput.required = true;

  const noteInput = document.createElement("input");
  noteInput.className = "member-points-input member-points-note";
  noteInput.type = "text";
  noteInput.maxLength = 240;
  noteInput.placeholder = "Payment note (optional)";
  noteInput.setAttribute("aria-label", `Payment note for ${member.email}`);

  const addPointsButton = document.createElement("button");
  addPointsButton.className = "member-action member-action--points";
  addPointsButton.type = "submit";
  addPointsButton.textContent = "Add points";

  pointsForm.append(pointsInput, noteInput, addPointsButton);
  pointsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    void submitPoints(member.id, pointsInput, noteInput, addPointsButton);
  });

  card.append(email, points, meta);
  if (member.status === "approved") {
    card.append(pointsForm, createItemGrantForm(member.id, member.email));
  }
  card.append(actions);
  return card;
}

function createItemGrantForm(userId, email) {
  const itemGrantForm = document.createElement("form");
  itemGrantForm.className = "member-points-form";
  itemGrantForm.setAttribute("aria-label", `Send an item to ${email}`);

  const itemSelect = document.createElement("select");
  itemSelect.className = "member-points-input";
  itemSelect.setAttribute("aria-label", `Item to send to ${email}`);
  itemSelect.required = true;
  const chooseItem = document.createElement("option");
  chooseItem.value = "";
  chooseItem.textContent = "Choose item";
  chooseItem.disabled = true;
  chooseItem.selected = true;
  itemSelect.append(chooseItem);
  for (const [itemType, itemName] of adminGrantableItems) {
    const option = document.createElement("option");
    option.value = itemType;
    option.textContent = itemName;
    itemSelect.append(option);
  }

  const itemQuantity = document.createElement("input");
  itemQuantity.className = "member-points-input";
  itemQuantity.type = "number";
  itemQuantity.min = "1";
  itemQuantity.max = "100";
  itemQuantity.step = "1";
  itemQuantity.value = "1";
  itemQuantity.placeholder = "Qty (max 100)";
  itemQuantity.inputMode = "numeric";
  itemQuantity.setAttribute("aria-label", `Quantity to send to ${email}`);
  itemQuantity.required = true;

  const sendItemButton = document.createElement("button");
  sendItemButton.className = "member-action member-action--points";
  sendItemButton.type = "submit";
  sendItemButton.textContent = "Send item";
  itemGrantForm.append(itemSelect, itemQuantity, sendItemButton);
  itemGrantForm.addEventListener("submit", (event) => {
    event.preventDefault();
    void submitMemberItem(userId, email, itemSelect, itemQuantity, sendItemButton);
  });
  return itemGrantForm;
}

function createAdminRecipientCard(member) {
  const card = document.createElement("article");
  card.className = "member-card";

  const email = document.createElement("p");
  email.className = "member-email";
  email.textContent = member.email;

  const role = document.createElement("p");
  role.className = "member-points";
  role.textContent = "Administrator";

  card.append(email, role, createItemGrantForm(member.id, member.email));
  return card;
}

function createCatalogInput(type, name, value, placeholder, options = {}) {
  const input = document.createElement(type === "textarea" ? "textarea" : "input");
  input.className = `member-points-input${type === "textarea" ? " pet-description-input" : ""}`;
  if (type !== "textarea") input.type = type;
  input.name = name;
  input.value = value ?? "";
  input.placeholder = placeholder;
  input.setAttribute("aria-label", placeholder);
  if (options.required) input.required = true;
  if (options.min !== undefined) input.min = String(options.min);
  if (options.max !== undefined) input.max = String(options.max);
  if (options.maxLength !== undefined) input.maxLength = options.maxLength;
  if (type === "number") {
    input.step = "1";
    input.inputMode = "numeric";
  }
  return input;
}

function createImageKeySelect(value, label) {
  const select = document.createElement("select");
  select.className = "member-points-input";
  select.name = "image_key";
  select.setAttribute("aria-label", label);
  for (const [key, name] of [
    ["cat", "Mochi cat"],
    ["puppy", "Mochi puppy"],
    ["bunny", "Mochi bunny"],
    ["fox", "Mochi fox"],
    ["bear", "Mochi bear"],
    ["dragon", "Mochi dragon"],
  ]) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = name;
    select.append(option);
  }
  select.value = value;
  return select;
}

function createRaritySelect(value, label) {
  const select = document.createElement("select");
  select.className = "member-points-input";
  select.name = "rarity";
  select.setAttribute("aria-label", label);
  for (const [rarity, rate] of [
    ["common", "0.003"],
    ["uncommon", "0.006"],
    ["rare", "0.009"],
    ["epic", "0.015"],
    ["legendary", "0.03"],
    ["mythical", "0.045"],
    ["godly", "0.06"],
  ]) {
    const option = document.createElement("option");
    option.value = rarity;
    option.textContent = `${getRarityLabel(rarity)} — ${rate} points/hour`;
    select.append(option);
  }
  select.value = value;
  return select;
}

function createAdminPetCard(pet) {
  const card = document.createElement("article");
  card.className = "admin-pet-card";
  card.append(createPetImage(pet));

  const form = document.createElement("form");
  form.className = "pet-admin-edit-form";
  form.append(
    createCatalogInput("text", "name", pet.name, "Pet name", {
      required: true,
      maxLength: 80,
    }),
    createCatalogInput("textarea", "description", pet.description, "Short description", {
      maxLength: 300,
    }),
    createImageKeySelect(pet.image_key, "Pet picture"),
    createRaritySelect(pet.rarity, "Pet rarity and earning rate"),
    createCatalogInput("number", "price_points", pet.price_points, "MochiPoints price", {
      min: 0,
      max: 2147483647,
    }),
    createCatalogInput("number", "price_referral_coins", pet.price_referral_coins, "Referral Coin price", {
      min: 0,
      max: 2147483647,
    }),
    createCatalogInput("number", "price_withdrawal_slips", pet.price_withdrawal_slips, "Withdrawal Slip price", {
      min: 0,
      max: 2147483647,
    }),
    createCatalogInput("number", "stock", pet.stock, "Stock", {
      required: true,
      min: 0,
      max: 2147483647,
    }),
  );

  const activeLabel = document.createElement("label");
  activeLabel.className = "pet-active-toggle";
  const activeInput = document.createElement("input");
  activeInput.type = "checkbox";
  activeInput.name = "is_active";
  activeInput.checked = pet.is_active;
  activeLabel.append(activeInput, document.createTextNode("Show in shop"));

  const saveButton = document.createElement("button");
  saveButton.className = "member-action member-action--points";
  saveButton.type = "submit";
  saveButton.textContent = "Save pet";

  form.append(activeLabel, saveButton);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void savePetCatalog(form, "catalog_update", pet.id, saveButton);
  });
  card.append(form);
  return card;
}

function getPetFormValues(form) {
  const values = new FormData(form);
  return {
    name: String(values.get("name") ?? "").trim(),
    description: String(values.get("description") ?? "").trim(),
    image_key: String(values.get("image_key") ?? ""),
    rarity: String(values.get("rarity") ?? ""),
    price_points: Number(values.get("price_points") || 0),
    price_referral_coins: Number(values.get("price_referral_coins") || 0),
    price_withdrawal_slips: Number(values.get("price_withdrawal_slips") || 0),
    stock: Number(values.get("stock")),
    is_active: values.get("is_active") === "on",
  };
}

function validatePetValues(pet) {
  if (!pet.name || pet.name.length > 80) return "Enter a pet name up to 80 characters.";
  if (pet.description.length > 300) return "Pet descriptions must be 300 characters or fewer.";
  if (!["cat", "puppy", "bunny", "fox", "bear", "dragon"].includes(pet.image_key)) {
    return "Choose one of the pet pictures.";
  }
  if (!["common", "uncommon", "rare", "epic", "legendary", "mythical", "godly"].includes(pet.rarity)) {
    return "Choose a pet rarity.";
  }
  const prices = [
    pet.price_points,
    pet.price_referral_coins,
    pet.price_withdrawal_slips,
  ];
  if (prices.some((price) => !Number.isSafeInteger(price) || price < 0)) {
    return "Pet prices must be whole numbers and cannot be negative.";
  }
  if (prices.every((price) => price === 0)) {
    return "Set a price in at least one currency.";
  }
  if (!Number.isSafeInteger(pet.stock) || pet.stock < 0) {
    return "Stock must be a whole number and cannot be negative.";
  }
  return "";
}

async function savePetCatalog(form, action, petId, button) {
  const pet = getPetFormValues(form);
  const validationError = validatePetValues(pet);
  if (validationError) {
    showStatus(adminStatus, validationError, "error");
    return;
  }

  button.disabled = true;
  showStatus(adminStatus, "Saving pet listing…");
  try {
    await invokeAccountAdmin({ action, petId, ...pet });
    if (action === "catalog_create") {
      form.reset();
      document.querySelector("#pet-create-active").checked = true;
    }
    const [membersRefreshed, shopRefreshed] = await Promise.all([
      loadMembers(),
      loadPetShop(),
    ]);
    const refreshed = membersRefreshed && shopRefreshed;
    showStatus(
      adminStatus,
      refreshed ? "Pet shop listing saved." : "Pet saved, but the list did not refresh. Tap refresh to check.",
      refreshed ? "success" : "error",
    );
  } catch (error) {
    showStatus(adminStatus, error.message, "error");
  } finally {
    button.disabled = false;
  }
}

function getShopItemValues(form) {
  const values = new FormData(form);
  const itemType = String(values.get("item_type") ?? "");
  return {
    item_type: itemType,
    name: adminGrantableItems.find(([type]) => type === itemType)?.[1] ?? "",
    description: "",
    price_points: Number(values.get("price_points") || 0),
    price_referral_coins: Number(values.get("price_referral_coins") || 0),
    price_withdrawal_slips: Number(values.get("price_withdrawal_slips") || 0),
    stock: Number(values.get("stock")),
    is_active: values.get("is_active") === "on",
  };
}

function validateShopItemValues(item) {
  if (!adminGrantableItems.some(([itemType]) => itemType === item.item_type)) {
    return "Choose an existing item type.";
  }
  const prices = [
    item.price_points,
    item.price_referral_coins,
    item.price_withdrawal_slips,
  ];
  if (prices.some((price) => !Number.isSafeInteger(price) || price < 0)) {
    return "Item prices must be whole numbers and cannot be negative.";
  }
  if (prices.every((price) => price === 0)) {
    return "Set a price in at least one currency.";
  }
  if (!Number.isSafeInteger(item.stock) || item.stock < 0) {
    return "Item stock must be a whole number and cannot be negative.";
  }
  return "";
}

function createAdminShopItemCard(item) {
  const card = document.createElement("article");
  card.className = "admin-pet-card";

  const form = document.createElement("form");
  form.className = "pet-admin-edit-form";
  const heading = document.createElement("h5");
  heading.textContent = item.name;
  const itemType = document.createElement("input");
  itemType.type = "hidden";
  itemType.name = "item_type";
  itemType.value = item.item_type;
  form.append(
    heading,
    itemType,
    createCatalogInput("number", "price_points", item.price_points, "MochiPoints price", {
      min: 0,
      max: 2147483647,
    }),
    createCatalogInput("number", "price_referral_coins", item.price_referral_coins, "Referral Coin price", {
      min: 0,
      max: 2147483647,
    }),
    createCatalogInput("number", "price_withdrawal_slips", item.price_withdrawal_slips, "Withdrawal Slip price", {
      min: 0,
      max: 2147483647,
    }),
    createCatalogInput("number", "stock", item.stock, "Stock", {
      required: true,
      min: 0,
      max: 2147483647,
    }),
  );

  const activeLabel = document.createElement("label");
  activeLabel.className = "pet-active-toggle";
  const activeInput = document.createElement("input");
  activeInput.type = "checkbox";
  activeInput.name = "is_active";
  activeInput.checked = item.is_active;
  activeLabel.append(activeInput, document.createTextNode("Show in shop"));

  const saveButton = document.createElement("button");
  saveButton.className = "member-action member-action--points";
  saveButton.type = "submit";
  saveButton.textContent = "Save item";
  form.append(activeLabel, saveButton);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    void saveShopItem(form, "shop_item_update", item.id, saveButton);
  });
  card.append(form);
  return card;
}

async function saveShopItem(form, action, itemId, button) {
  const item = getShopItemValues(form);
  const validationError = validateShopItemValues(item);
  if (validationError) {
    showStatus(adminStatus, validationError, "error");
    return;
  }

  button.disabled = true;
  showStatus(adminStatus, "Saving shop item…");
  try {
    await invokeAccountAdmin({ action, itemId, ...item });
    if (action === "shop_item_create") {
      form.reset();
      document.querySelector("#shop-item-create-active").checked = true;
    }
    const [membersRefreshed, shopRefreshed] = await Promise.all([
      loadMembers(),
      loadPetShop(),
    ]);
    const refreshed = membersRefreshed && shopRefreshed;
    showStatus(
      adminStatus,
      refreshed
        ? "Shop item saved."
        : "Shop item saved, but the lists did not refresh. Tap refresh to check.",
      refreshed ? "success" : "error",
    );
  } catch (error) {
    showStatus(adminStatus, error.message, "error");
  } finally {
    button.disabled = false;
  }
}

async function loadMembers() {
  if (!supabase || adminRequestInFlight || adminPanel.hidden) return false;
  adminRequestInFlight = true;
  refreshMembersButton.disabled = true;
  showStatus(adminStatus, "Loading member accounts…");

  try {
    const [result, catalog, withdrawals, shopItems] = await Promise.all([
      invokeAccountAdmin({ action: "list" }),
      invokeAccountAdmin({ action: "catalog_list" }),
      invokeAccountAdmin({ action: "withdrawal_admin_list" }),
      invokeAccountAdmin({ action: "shop_items_list" }),
    ]);
    pendingMembersList.replaceChildren();
    approvedMembersList.replaceChildren();
    bannedMembersList.replaceChildren();
    adminRecipientsList.replaceChildren();
    adminPetList.replaceChildren();
    for (const pet of catalog.pets) {
      adminPetList.append(createAdminPetCard(pet));
    }
    if (catalog.pets.length === 0) {
      const emptyCatalog = document.createElement("p");
      emptyCatalog.className = "pet-section-note";
      emptyCatalog.textContent = "Add a pet above to start the shop.";
      adminPetList.append(emptyCatalog);
    }
    const pendingMembers = result.members.filter((member) => member.status === "pending");
    const approvedMembers = result.members.filter((member) => member.status === "approved");
    const bannedMembers = result.members.filter((member) => member.status === "banned");
    renderAdminMemberList(pendingMembersList, pendingMembers, "No accounts awaiting approval.");
    renderAdminMemberList(approvedMembersList, approvedMembers, "No approved members yet.");
    renderAdminMemberList(bannedMembersList, bannedMembers, "No banned accounts.");
    renderAdminRecipientList(result.adminRecipients ?? []);
    renderAdminWithdrawals(withdrawals.requests ?? []);
    adminShopItemList.replaceChildren();
    const listedShopItems = shopItems.items ?? [];
    updateShopItemCreateOptions(listedShopItems);
    for (const item of listedShopItems) {
      adminShopItemList.append(createAdminShopItemCard(item));
    }
    if (!listedShopItems.length) {
      const emptyItems = document.createElement("p");
      emptyItems.className = "pet-section-note";
      emptyItems.textContent = "Add an item to make it available in the member Shop.";
      adminShopItemList.append(emptyItems);
    }
    pendingMemberCount.textContent = String(pendingMembers.length);
    approvedMemberCount.textContent = String(approvedMembers.length);
    bannedMemberCount.textContent = String(bannedMembers.length);
    pendingWithdrawalCount.textContent = String(
      withdrawals.requests.filter((request) => request.status === "pending").length,
    );
    showStatus(adminStatus, `${result.members.length} member account(s) loaded.`, "success");
    return true;
  } catch (error) {
    showStatus(adminStatus, error.message, "error");
    return false;
  } finally {
    adminRequestInFlight = false;
    refreshMembersButton.disabled = false;
  }
}

function renderAdminMemberList(container, members, emptyMessage) {
  container.replaceChildren();
  if (members.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "pet-section-note";
    emptyState.textContent = emptyMessage;
    container.append(emptyState);
    return;
  }
  for (const member of members) {
    container.append(createMemberCard(member));
  }
}

function renderAdminRecipientList(recipients) {
  adminRecipientsList.replaceChildren();
  if (recipients.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "pet-section-note";
    emptyState.textContent = "No approved administrator accounts.";
    adminRecipientsList.append(emptyState);
    return;
  }
  for (const recipient of recipients) {
    adminRecipientsList.append(createAdminRecipientCard(recipient));
  }
}

function renderAdminWithdrawals(requests) {
  adminWithdrawalsList.replaceChildren();
  if (!requests.length) {
    const emptyState = document.createElement("p");
    emptyState.className = "pet-section-note";
    emptyState.textContent = "No withdrawal requests yet.";
    adminWithdrawalsList.append(emptyState);
    return;
  }

  for (const request of requests) {
    const card = document.createElement("article");
    card.className = "withdrawal-request-card";

    const heading = document.createElement("div");
    heading.className = "withdrawal-request-heading";
    const amount = document.createElement("strong");
    amount.textContent = formatPesos(request.amount_pesos);
    const status = document.createElement("span");
    status.className = `member-state member-state--${request.status}`;
    status.textContent = request.status;
    heading.append(amount, status);

    const details = document.createElement("p");
    details.className = "withdrawal-request-details";
    details.textContent = `${request.email} · ${request.gcash_name} · ${request.gcash_number}`;
    const requirements = document.createElement("p");
    requirements.className = "pet-section-note";
    requirements.textContent = `${Number(request.amount_pesos).toLocaleString()} MochiPoints · ${Number(request.amount_pesos) / 500} withdrawal slip(s) · Requested ${new Date(request.created_at).toLocaleString()}`;
    card.append(heading, details, requirements);

    if (request.status === "pending") {
      card.append(
        createWithdrawalActionButton(request, "approve", "Approve & deduct"),
        createWithdrawalActionButton(request, "reject", "Reject"),
      );
    } else if (request.status === "approved") {
      const payoutNote = document.createElement("p");
      payoutNote.className = "pet-section-note";
      payoutNote.textContent = "Points and slips deducted. Send the GCash payment, then mark this request paid.";
      card.append(payoutNote, createWithdrawalActionButton(request, "paid", "Mark paid"));
    } else if (request.status === "paid" && request.paid_at) {
      const paidDate = document.createElement("p");
      paidDate.className = "pet-section-note";
      paidDate.textContent = `Paid ${new Date(request.paid_at).toLocaleString()}.`;
      card.append(paidDate);
    }

    adminWithdrawalsList.append(card);
  }
}

function createWithdrawalActionButton(request, action, label) {
  const button = document.createElement("button");
  button.className = action === "reject" ? "member-action member-action--delete" : "member-action member-action--points";
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", () => void reviewWithdrawalRequest(request, action, button));
  return button;
}

async function reviewWithdrawalRequest(request, action, button) {
  const confirmation = action === "approve"
    ? `Approve ${formatPesos(request.amount_pesos)} for ${request.email}? This deducts the points and withdrawal slips now.`
    : action === "paid"
      ? `Confirm that ${formatPesos(request.amount_pesos)} was sent to ${request.gcash_number}?`
      : `Reject the ${formatPesos(request.amount_pesos)} request from ${request.email}? No points or slips will be deducted.`;
  if (!window.confirm(confirmation)) return;

  button.disabled = true;
  showStatus(adminStatus, "Updating withdrawal request…");
  try {
    const result = await invokeAccountAdmin({
      action: "review_withdrawal",
      requestId: request.id,
      reviewAction: action,
    });
    const refreshed = await loadMembers();
    const statusText = result.status === "approved"
      ? `Approved. ${Number(result.points).toLocaleString()} points and ${result.slips} slip(s) deducted.`
      : result.status === "paid"
        ? "Withdrawal marked as paid."
        : "Withdrawal request rejected. No points or slips were deducted.";
    showStatus(
      adminStatus,
      refreshed ? statusText : `${statusText} The request list did not refresh; tap refresh to check.`,
      refreshed ? "success" : "error",
    );
  } catch (error) {
    showStatus(adminStatus, error.message, "error");
  } finally {
    button.disabled = false;
  }
}

async function submitPoints(userId, pointsInput, noteInput, button) {
  if (button.disabled) return;

  const points = Number(pointsInput.value);
  if (!Number.isSafeInteger(points) || points < 1 || points > 2147483647) {
    showStatus(adminStatus, "Enter a whole number of points greater than zero.", "error");
    return;
  }

  button.disabled = true;
  pointsInput.disabled = true;
  noteInput.disabled = true;
  showStatus(adminStatus, "Adding points…");
  try {
    const result = await invokeAccountAdmin({
      action: "add_points",
      userId,
      points,
      note: noteInput.value.trim(),
    });
    pointsInput.value = "";
    noteInput.value = "";
    let refreshed = false;
    if (userId === signedInUserId) {
      currentPointsBalance = Number(result.balance);
      renderPointsBalance();
      refreshed = await loadPetShop();
      await refreshPetEarnings();
    } else {
      refreshed = await loadMembers();
    }
    showStatus(
      adminStatus,
      refreshed
        ? `${points.toLocaleString()} points added. New balance: ${Number(result.balance).toLocaleString()}.`
        : "Points were added, but the list did not refresh. Tap refresh to check the balance.",
      refreshed ? "success" : "error",
    );
  } catch (error) {
    showStatus(adminStatus, error.message, "error");
  } finally {
    button.disabled = false;
    pointsInput.disabled = false;
    noteInput.disabled = false;
  }
}

async function submitMemberItem(userId, email, itemSelect, quantityInput, button) {
  if (button.disabled) return;
  const quantity = Number(quantityInput.value);
  if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100) {
    showStatus(adminStatus, "Enter an item quantity from 1 to 100.", "error");
    return;
  }

  button.disabled = true;
  itemSelect.disabled = true;
  quantityInput.disabled = true;
  const itemName = itemSelect.selectedOptions[0]?.textContent ?? "Item";
  showStatus(adminStatus, `Sending ${itemName}…`);
  try {
    const result = await invokeAccountAdmin({
      action: "grant_item",
      userId,
      itemType: itemSelect.value,
      quantity,
    });
    const [membersRefreshed, inventoryRefreshed] = await Promise.all([
      loadMembers(),
      userId === signedInUserId ? loadInventory() : Promise.resolve(true),
    ]);
    const refreshed = membersRefreshed && inventoryRefreshed;
    const recipient = userId === signedInUserId ? "your account" : email;
    showStatus(
      adminStatus,
      refreshed
        ? `Sent ${quantity} ${result.itemName} to ${recipient}.`
        : `Sent ${quantity} ${result.itemName} to ${recipient}, but the latest data did not refresh. Tap refresh to check.`,
      refreshed ? "success" : "error",
    );
  } catch (error) {
    showStatus(adminStatus, error.message, "error");
  } finally {
    button.disabled = false;
    itemSelect.disabled = false;
    quantityInput.disabled = false;
  }
}

async function updateMember(member, action, button) {
  const confirmation =
    action === "ban"
      ? `Ban ${member.email}? They will no longer be able to sign in.`
      : action === "delete"
        ? `Permanently delete ${member.email}? This cannot be undone.`
        : "";
  if (confirmation && !window.confirm(confirmation)) {
    return;
  }

  button.disabled = true;
  showStatus(adminStatus, "Updating account…");
  try {
    const result = await invokeAccountAdmin({ action, userId: member.id });
    showStatus(
      adminStatus,
      action === "delete"
        ? "Account permanently deleted."
        : action === "approve"
          ? result.approvalBonus?.awarded && result.welcomeGift?.awarded
            ? `Account approved. ${Number(result.approvalBonus.amount).toLocaleString()} MochiPoints and a Welcome Gift Box awarded.`
            : result.approvalBonus?.awarded
              ? `Account approved. ${Number(result.approvalBonus.amount).toLocaleString()} MochiPoints awarded; the Welcome Gift Box was already awarded.`
              : result.welcomeGift?.awarded
                ? "Account approved and a Welcome Gift Box sent. The MochiPoints bonus was already awarded."
                : "Account approved. The MochiPoints bonus and Welcome Gift Box were already awarded."
          : "Account updated.",
      "success",
    );
    await loadMembers();
  } catch (error) {
    showStatus(adminStatus, error.message, "error");
  } finally {
    button.disabled = false;
  }
}

setMode("login");

for (const tab of accountTabs) {
  tab.addEventListener("click", () => openAccountTab(tab.dataset.accountTab));
  tab.addEventListener("keydown", (event) => {
    const visibleTabs = accountTabs.filter((candidate) => !candidate.hidden);
    const currentIndex = visibleTabs.indexOf(tab);
    let nextIndex;

    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % visibleTabs.length;
    else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + visibleTabs.length) % visibleTabs.length;
    } else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = visibleTabs.length - 1;
    else return;

    event.preventDefault();
    openAccountTab(visibleTabs[nextIndex].dataset.accountTab, true);
  });
}

copyReferralLink.addEventListener("click", async () => {
  if (!referralLink.value) return;
  try {
    await navigator.clipboard.writeText(referralLink.value);
    showStatus(referralStatus, "Referral link copied.", "success");
  } catch {
    referralLink.select();
    document.execCommand("copy");
    showStatus(referralStatus, "Referral link copied.", "success");
  }
});

const { VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY } = import.meta.env;

if (!VITE_SUPABASE_URL || !VITE_SUPABASE_ANON_KEY) {
  showStatus(
    authStatus,
    "Add your Supabase URL and publishable/anon key to .env, then restart the app.",
    "error",
  );
  submitButton.disabled = true;
} else {
  try {
    supabase = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY);
    supabase.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => {
        void renderSession(session);
      }, 0);
    });
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        showStatus(authStatus, error.message, "error");
        return;
      }
      void renderSession(data.session);
    });
  } catch (error) {
    showStatus(authStatus, `Supabase configuration error: ${error.message}`, "error");
    submitButton.disabled = true;
  }
}

loginTab.addEventListener("click", () => setMode("login"));
registerTab.addEventListener("click", () => setMode("register"));
refreshMembersButton.addEventListener("click", loadMembers);
refreshPointsHistoryButton.addEventListener("click", () => void loadPointsHistory());
refreshAdminPointsHistoryButton.addEventListener("click", () => void loadAdminPointsHistory());
adminPointsHistoryUser.addEventListener("change", () => void loadAdminPointsHistory());
supportChatLauncher.addEventListener("click", () => {
  const isOpening = supportChatPanel.hidden;
  supportChatPanel.hidden = !isOpening;
  supportChatLauncher.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) {
    void loadMemberSupportThread();
    startSupportPolling();
    supportChatInput.focus();
  } else if (
    adminPanel.hidden ||
    document.querySelector("#admin-support-panel").hidden
  ) {
    stopSupportPolling();
  }
});
supportChatClose.addEventListener("click", () => {
  supportChatPanel.hidden = true;
  supportChatLauncher.setAttribute("aria-expanded", "false");
  if (
    adminPanel.hidden ||
    document.querySelector("#admin-support-panel").hidden
  ) {
    stopSupportPolling();
  }
});
supportChatForm.addEventListener("submit", (event) => void sendSupportMessage(event));
refreshSupportConversationsButton.addEventListener("click", () => {
  void loadSupportConversations();
  if (selectedSupportConversationId) void loadAdminSupportThread();
});
adminSupportReplyForm.addEventListener("submit", (event) => void sendSupportReply(event));
shopBuyOneWithdrawalSlipButton.addEventListener("click", () =>
  void buyWithdrawalSlips(1, shopBuyOneWithdrawalSlipButton, shopWithdrawalStatus),
);
shopBuyTwoWithdrawalSlipsButton.addEventListener("click", () =>
  void buyWithdrawalSlips(2, shopBuyTwoWithdrawalSlipsButton, shopWithdrawalStatus),
);
for (const button of withdrawalAmountButtons) {
  button.addEventListener("click", () => {
    selectedWithdrawalAmount = Number(button.dataset.withdrawalAmount);
    withdrawalRequestForm.reset();
    withdrawalClaimAmount.textContent = selectedWithdrawalAmount === 500
      ? "₱500 · 500 MochiPoints + 1 Withdrawal Slip"
      : "₱1,000 · 1,000 MochiPoints + 2 Withdrawal Slips";
    showStatus(withdrawalDialogStatus, "");
    withdrawalClaimDialog.showModal();
    withdrawalGcashNameInput.focus();
  });
}

withdrawalDialogClose.addEventListener("click", () => withdrawalClaimDialog.close());
withdrawalRequestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase || !signedInUserId || withdrawalSubmitButton.disabled) return;

  const amountPesos = selectedWithdrawalAmount;
  if (![500, 1000].includes(amountPesos)) {
    showStatus(withdrawalDialogStatus, "Choose a ₱500 or ₱1,000 withdrawal.", "error");
    return;
  }
  withdrawalSubmitButton.disabled = true;
  showStatus(withdrawalDialogStatus, "Submitting your claim…");
  try {
    await invokeAccountAdmin({
      action: "create_withdrawal_request",
      amountPesos,
      gcashName: withdrawalGcashNameInput.value.trim(),
      gcashNumber: withdrawalGcashNumberInput.value.trim(),
    });
    withdrawalClaimDialog.close();
    withdrawalRequestForm.reset();
    selectedWithdrawalAmount = null;
    showStatus(
      withdrawalStatus,
      "Claim submitted. MochiPoints and Withdrawal Slips will only be deducted if an admin approves it.",
      "success",
    );
    await loadWithdrawalData();
  } catch (error) {
    showStatus(withdrawalDialogStatus, error.message, "error");
  } finally {
    withdrawalSubmitButton.disabled = false;
  }
});
proofUploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase || !signedInUserId) return;

  const file = proofFileInput.files?.[0];
  if (!file) {
    showStatus(proofUploadStatus, "Choose an image or PDF to upload.", "error");
    return;
  }
  const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp", "application/pdf"]);
  if (!allowedTypes.has(file.type)) {
    showStatus(proofUploadStatus, "Choose a JPG, PNG, WebP, or PDF file.", "error");
    return;
  }
  if (file.size === 0 || file.size > 5 * 1024 * 1024) {
    showStatus(proofUploadStatus, "The file must be larger than 0 and no more than 5 MB.", "error");
    return;
  }

  proofUploadButton.disabled = true;
  proofFileInput.disabled = true;
  showStatus(proofUploadStatus, "Uploading your proof…");
  try {
    const { error } = await supabase.storage
      .from("payment-proofs")
      .upload(`${signedInUserId}/proof`, file, {
        contentType: file.type,
        upsert: true,
      });
    if (error) throw error;
    proofFileInput.value = "";
    showStatus(proofUploadStatus, "Payment proof uploaded. An admin can review it with your application.", "success");
  } catch (error) {
    showStatus(proofUploadStatus, `Could not upload payment proof: ${error.message}`, "error");
  } finally {
    proofUploadButton.disabled = false;
    proofFileInput.disabled = false;
  }
});
pendingSignoutButton.addEventListener("click", async () => {
  pendingSignoutButton.disabled = true;
  showStatus(proofUploadStatus, "Signing out…");
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  } catch (error) {
    showStatus(proofUploadStatus, `Could not sign out: ${error.message}`, "error");
  } finally {
    pendingSignoutButton.disabled = false;
  }
});
petCreateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  void savePetCatalog(petCreateForm, "catalog_create", null, petCreateButton);
});
shopItemCreateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  void saveShopItem(shopItemCreateForm, "shop_item_create", null, shopItemCreateButton);
});
selfPointsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!signedInUserId) return;
  void submitPoints(signedInUserId, selfPointsInput, selfPointsNote, selfPointsButton);
});

togglePasswordButton.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  togglePasswordButton.textContent = showing ? "Show" : "Hide";
  togglePasswordButton.setAttribute("aria-label", showing ? "Show password" : "Hide password");
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabase) return;

  submitButton.disabled = true;
  showStatus(authStatus, mode === "register" ? "Creating your account…" : "Signing in…");

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const nickname = nicknameInput.value.trim();

  try {
    if (mode === "register") {
      const emailRedirectTo = new URL(import.meta.env.BASE_URL, window.location.origin).toString();
      const referralCode = new URLSearchParams(window.location.search).get("ref")?.trim().toUpperCase();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo,
          data: {
            ...(referralCode ? { referral_code: referralCode } : {}),
            nickname,
          },
        },
      });

      if (error) throw error;
      showStatus(
        authStatus,
        data.session
          ? "Account created. You can optionally upload payment proof while your account awaits approval."
          : "Account created. Confirm your email, then sign in to optionally upload payment proof while your account awaits approval.",
        "success",
      );
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signInError) {
        if (
          signInError.code === "user_banned" ||
          signInError.message.toLowerCase().includes("banned")
        ) {
          throw new Error("This account has been banned. Contact Mochipets support.");
        }
        if (
          signInError.message === "Invalid login credentials" ||
          signInError.status === 400
        ) {
          throw new Error("Invalid email or password.");
        }
        throw signInError;
      }
      showStatus(authStatus, "Signed in successfully.", "success");
    }
  } catch (error) {
    showStatus(authStatus, error.message || "Authentication failed. Please try again.", "error");
  } finally {
    submitButton.disabled = false;
  }
});

signoutButton.addEventListener("click", async () => {
  if (!supabase) return;
  signoutButton.disabled = true;
  showStatus(accountStatus, "Signing out…");
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    showStatus(authStatus, "You have signed out.", "success");
  } catch (error) {
    showStatus(accountStatus, error.message || "Could not sign out. Please try again.", "error");
  } finally {
    signoutButton.disabled = false;
  }
});
