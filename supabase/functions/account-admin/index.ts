import { createClient } from "npm:@supabase/supabase-js@2";

const supabaseUrl = Deno.env.get("SUPABASE_URL")?.replace(/\/$/, "");
const publicKey =
  Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
const allowedOrigins = new Set([
  "https://mochiph-pets.github.io",
  "https://mochi-phpets.github.io",
]);
const shopItemNames: Record<string, string> = {
  referred_common_gift_box: "Referred Gift Box",
  welcome_gift_box: "Welcome Gift Box",
  egg_shell: "Egg Shell",
  soft_leaf: "Soft Leaf",
  cotton_boll: "Cotton Boll",
  sweet_berry: "Sweet Berry",
  driftwood: "Driftwood",
  moon_crystal: "Moon Crystal",
  common_egg: "Common Egg",
  basic_incubator: "Basic Incubator",
  cozy_incubator: "Cozy Incubator",
  advanced_incubator: "Advanced Incubator",
  mochi_treat: "Mochi Treat",
  grooming_brush: "Grooming Brush",
  decor_soft_bed: "Soft Pet Bed",
  decor_plush_toy: "Plush Toy",
  decor_star_lamp: "Star Lamp",
  withdrawal_slip: "Withdrawal Slip",
  syringe_sss: "Syringe (SSS)",
  syringe_s: "Syringe (S)",
  syringe_a: "Syringe (A)",
  syringe_b: "Syringe (B)",
  syringe_c: "Syringe (C)",
  syringe_d: "Syringe (D)",
  mochi_bun: "Mochi Bun",
  revive_pill: "Revive Pill",
  mochi_boss_coin: "Mochi Boss Coin",
  potion: "Potion",
  max_potion: "Max Potion",
  mochi_candy: "Mochi Candy",
  mochi_large_candy: "Mochi Large Candy",
  damage_juice: "Damage Juice",
  strengthening_juice: "Strengthening Juice",
  hp_juice: "HP Juice",
  forbidden_pill: "Forbidden Pill",
  referral_coin: "Referral Coin",
};
const shopItemDescriptions: Record<string, string> = {
  referred_common_gift_box: "Random common pet when open",
  welcome_gift_box: "Contains a Common Egg, an A-rank Syringe, 10 Mochi Buns, 5 Moon Crystals, and 2 random Common pets.",
  egg_shell: "A sturdy shell fragment. Collect three to craft a Common Egg.",
  soft_leaf: "Found on a Mochipet expedition.",
  cotton_boll: "Found on a Mochipet expedition.",
  sweet_berry: "Found on a Mochipet expedition.",
  driftwood: "Found on a Mochipet expedition.",
  moon_crystal: "A rare crystal used in advanced crafting.",
  common_egg: "Use an incubator to hatch a Common pet over time, or a Syringe to hatch instantly.",
  basic_incubator: "A simple incubator. Hatches an egg in 48 hours.",
  cozy_incubator: "A warm incubator. Hatches an egg in 24 hours.",
  advanced_incubator: "A crystal-powered incubator. Hatches an egg in 12 hours.",
  mochi_treat: "Give a treat to one of your pets to increase its affection.",
  grooming_brush: "Brush one of your pets to increase its affection.",
  decor_soft_bed: "Equip this cozy bed in your Mochipets home.",
  decor_plush_toy: "Equip this playful toy in your Mochipets home.",
  decor_star_lamp: "Equip this twinkling lamp in your Mochipets home.",
  withdrawal_slip: "Required for a GCash withdrawal request.",
  syringe_sss: "Instantly hatch a Common Egg into a random Godly pet.",
  syringe_s: "Instantly hatch a Common Egg into a random Mythical pet.",
  syringe_a: "Instantly hatch a Common Egg into a random Epic pet.",
  syringe_b: "Instantly hatch a Common Egg into a random Rare pet.",
  syringe_c: "Instantly hatch a Common Egg into a random Uncommon pet.",
  syringe_d: "Instantly hatch a Common Egg into a random Common pet.",
  mochi_bun: "Double one active pet's earnings for 20 minutes.",
  revive_pill: "Revives a fainted World Boss pet to full HP. Use it from the raid screen.",
  mochi_boss_coin: "A collectible reward earned from World Boss rankings.",
  potion: "Restores 20% of a living World Boss pet's max HP.",
  max_potion: "Restores a living World Boss pet to full HP.",
  mochi_candy: "Immediately adds 1 level to a pet, up to level 50.",
  mochi_large_candy: "Immediately adds 2 levels to a pet, up to level 50.",
  damage_juice: "Adds 100 World Boss damage per hour for 1 hour.",
  strengthening_juice: "Adds 100 World Boss Defense for 1 hour.",
  hp_juice: "Adds 300 World Boss max HP for 1 hour.",
  forbidden_pill: "Permanently grants 10 unspent stat points to a pet.",
  referral_coin: "Redeem to add 1 Referral Coin to your account balance.",
};

const adminClient =
  supabaseUrl && serviceRoleKey
    ? createClient(supabaseUrl, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null;

const publicClient =
  supabaseUrl && publicKey
    ? createClient(supabaseUrl, publicKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null;

function corsHeaders(origin: string) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
}

function respond(status: number, body: Record<string, unknown>, origin: string) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders(origin),
      "Content-Type": "application/json",
    },
  });
}

async function revokeSession(accessToken: string) {
  if (!supabaseUrl || !publicKey) return;
  await fetch(`${supabaseUrl}/auth/v1/logout?scope=global`, {
    method: "POST",
    headers: {
      apikey: publicKey,
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

async function signIn(email: string, password: string, origin: string) {
  if (!supabaseUrl || !publicKey || !adminClient) {
    return respond(503, { error: "Account sign-in is not configured." }, origin);
  }

  const tokenResponse = await fetch(`${supabaseUrl}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: {
      apikey: publicKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!tokenResponse.ok) {
    return respond(401, { error: "Invalid email or password." }, origin);
  }

  const session = await tokenResponse.json();
  const accessToken = session.access_token;
  const refreshToken = session.refresh_token;
  const userId = session.user?.id;

  if (
    typeof accessToken !== "string" ||
    typeof refreshToken !== "string" ||
    typeof userId !== "string"
  ) {
    console.error("Password grant returned an invalid session");
    return respond(502, { error: "Sign-in is temporarily unavailable." }, origin);
  }

  const { data: profile, error } = await adminClient
    .from("profiles")
    .select("status")
    .eq("id", userId)
    .maybeSingle();

  if (error || !profile) {
    await revokeSession(accessToken);
    console.error("Account approval lookup failed", error?.code ?? "profile missing");
    return respond(503, { error: "Account approval check is unavailable." }, origin);
  }

  if (profile.status !== "approved") {
    await revokeSession(accessToken);
    return respond(
      403,
      {
        error:
          profile.status === "banned"
            ? "This account has been disabled. Contact Mochipets support."
            : "Your account is waiting for admin approval.",
      },
      origin,
    );
  }

  return respond(200, { access_token: accessToken, refresh_token: refreshToken }, origin);
}

async function requireAdmin(request: Request) {
  if (!adminClient || !publicClient) {
    return { error: "Account administration is not configured." } as const;
  }

  const authorization = request.headers.get("authorization") ?? "";
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return { error: "Sign in as an administrator." } as const;

  const { data: authData, error: authError } = await publicClient.auth.getUser(token);
  if (authError || !authData.user) {
    return { error: "Your session is invalid. Please sign in again." } as const;
  }

  const { data: profile, error: profileError } = await adminClient
    .from("profiles")
    .select("role, status")
    .eq("id", authData.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Administrator lookup failed", profileError.code);
    return { error: "Could not verify administrator access." } as const;
  }
  if (profile?.role !== "admin" || profile.status !== "approved") {
    return { error: "Administrator access required." } as const;
  }

  return { adminId: authData.user.id } as const;
}

async function requireApprovedUser(request: Request) {
  if (!adminClient || !publicClient) {
    return { error: "Account services are not configured." } as const;
  }

  const authorization = request.headers.get("authorization") ?? "";
  const token = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return { error: "Sign in to continue." } as const;

  const { data: authData, error: authError } = await publicClient.auth.getUser(token);
  if (authError || !authData.user) {
    return { error: "Your session is invalid. Please sign in again." } as const;
  }

  const { data: profile, error: profileError } = await adminClient
    .from("profiles")
    .select("status")
    .eq("id", authData.user.id)
    .maybeSingle();

  if (profileError) {
    console.error("Account status lookup failed", profileError.code);
    return { error: "Could not verify account access." } as const;
  }
  if (profile?.status !== "approved") {
    return { error: "An approved account is required." } as const;
  }

  return { userId: authData.user.id } as const;
}

function isUuid(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
  );
}

function readPetValues(input: Record<string, unknown>) {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  const imageKey = typeof input.image_key === "string" ? input.image_key : "";
  const rarity = typeof input.rarity === "string" ? input.rarity : "";
  const pricePoints = input.price_points;
  const priceReferralCoins = input.price_referral_coins;
  const priceWithdrawalSlips = input.price_withdrawal_slips;
  const stock = input.stock;
  const isActive = input.is_active;
  const pointsPerHour: Record<string, number> = {
    common: 0.003,
    uncommon: 0.006,
    rare: 0.009,
    epic: 0.015,
    legendary: 0.03,
    mythical: 0.045,
    godly: 0.06,
  };

  if (!name || name.length > 80) return { error: "Enter a pet name up to 80 characters." } as const;
  if (description.length > 300) return { error: "Pet descriptions must be 300 characters or fewer." } as const;
  if (!["cat", "puppy", "bunny", "fox", "bear", "dragon"].includes(imageKey)) {
    return { error: "Choose one of the pet pictures." } as const;
  }
  if (!Object.hasOwn(pointsPerHour, rarity)) return { error: "Choose a pet rarity." } as const;
  const prices = [pricePoints, priceReferralCoins, priceWithdrawalSlips];
  if (
    prices.some((price) =>
      !Number.isSafeInteger(price) || Number(price) < 0 || Number(price) > 2147483647
    )
  ) {
    return { error: "Pet prices must be whole numbers and cannot be negative." } as const;
  }
  if (prices.every((price) => Number(price) === 0)) {
    return { error: "Set a price in at least one currency." } as const;
  }
  if (!Number.isSafeInteger(stock) || Number(stock) < 0 || Number(stock) > 2147483647) {
    return { error: "Stock must be a whole number and cannot be negative." } as const;
  }
  if (typeof isActive !== "boolean") {
    return { error: "Choose whether this pet is shown in the shop." } as const;
  }

  return {
    values: {
      name,
      description,
      image_key: imageKey,
      rarity,
      points_per_hour: pointsPerHour[rarity],
      price_points: pricePoints,
      price_referral_coins: priceReferralCoins,
      price_withdrawal_slips: priceWithdrawalSlips,
      stock,
      is_active: isActive,
    },
  } as const;
}

function readShopItemValues(input: Record<string, unknown>) {
  const itemType = typeof input.item_type === "string" ? input.item_type : "";
  const name = Object.hasOwn(shopItemNames, itemType) ? shopItemNames[itemType] : "";
  const pricePoints = input.price_points;
  const priceReferralCoins = input.price_referral_coins;
  const priceWithdrawalSlips = input.price_withdrawal_slips;
  const stock = input.stock;
  const isActive = input.is_active;

  if (!name) return { error: "Choose an existing item type." } as const;
  const prices = [pricePoints, priceReferralCoins, priceWithdrawalSlips];
  if (
    prices.some((price) =>
      !Number.isSafeInteger(price) || Number(price) < 0 || Number(price) > 2147483647
    )
  ) {
    return { error: "Item prices must be whole numbers and cannot be negative." } as const;
  }
  if (prices.every((price) => Number(price) === 0)) {
    return { error: "Set a price in at least one currency." } as const;
  }
  if (
    !Number.isSafeInteger(stock) ||
    Number(stock) < 0 ||
    Number(stock) > 2147483647
  ) {
    return { error: "Item stock must be a whole number and cannot be negative." } as const;
  }
  if (typeof isActive !== "boolean") {
    return { error: "Choose whether this item is shown in the shop." } as const;
  }

  return {
    values: {
      item_type: itemType,
      name,
      description: shopItemDescriptions[itemType] ?? "",
      price_points: pricePoints,
      price_referral_coins: priceReferralCoins,
      price_withdrawal_slips: priceWithdrawalSlips,
      stock,
      is_active: isActive,
    },
  } as const;
}

function petActionError(error: { message: string }, allowedMessages: string[]) {
  const match = allowedMessages.find((message) => error.message.includes(message));
  return match ?? null;
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin") ?? "";
  if (!allowedOrigins.has(origin)) {
    return new Response("Origin not allowed", { status: 403 });
  }

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders(origin) });
  }
  if (request.method !== "POST") {
    return respond(405, { error: "Method not allowed." }, origin);
  }
  if (!adminClient || !publicClient) {
    return respond(503, { error: "Account administration is not configured." }, origin);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 4096) {
    return respond(413, { error: "Request is too large." }, origin);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return respond(400, { error: "Invalid request." }, origin);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return respond(400, { error: "Invalid request." }, origin);
  }

  const input = body as Record<string, unknown>;
  const action = typeof input.action === "string" ? input.action : "";

  try {
    if (action === "login") {
      const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
      const password = typeof input.password === "string" ? input.password : "";
      if (!email || email.length > 254 || !password || password.length > 128) {
        return respond(400, { error: "Enter a valid email and password." }, origin);
      }
      return await signIn(email, password, origin);
    }

    if (
      action === "purchase" ||
      action === "purchase_shop_item" ||
      action === "activate" ||
      action === "deactivate" ||
      action === "merge" ||
      action === "sell" ||
      action === "collect_earnings" ||
      action === "allocate_pet_stat" ||
      action === "use_combat_item" ||
      action === "redeem_referral_coin" ||
      action === "open_gift" ||
      action === "open_welcome_gift" ||
      action === "world_boss_state" ||
      action === "join_world_boss" ||
      action === "use_world_boss_revive_pill" ||
      action === "delete_inventory_item" ||
      action === "craft_item" ||
      action === "care_pet" ||
      action === "equip_decor" ||
      action === "start_expedition" ||
      action === "claim_expedition" ||
      action === "start_incubation" ||
      action === "hatch_egg" ||
      action === "hatch_with_syringe" ||
      action === "use_mochi_bun" ||
      action === "buy_withdrawal_slips" ||
      action === "create_withdrawal_request" ||
      action === "withdrawal_list" ||
      action === "support_get" ||
      action === "support_send"
    ) {
      const user = await requireApprovedUser(request);
      if ("error" in user) return respond(403, { error: user.error }, origin);

      if (action === "support_get") {
        const { data: conversation, error: conversationError } = await adminClient
          .from("support_conversations")
          .select("id, status, updated_at")
          .eq("profile_id", user.userId)
          .maybeSingle();
        if (conversationError) {
          console.error("Support conversation lookup failed", conversationError.code);
          return respond(500, { error: "Could not load your support conversation." }, origin);
        }
        if (!conversation) return respond(200, { conversation: null, messages: [] }, origin);

        const { data: messages, error: messagesError } = await adminClient
          .from("support_messages")
          .select("id, sender_role, message, created_at")
          .eq("conversation_id", conversation.id)
          .order("created_at", { ascending: true })
          .limit(200);
        if (messagesError) {
          console.error("Support messages lookup failed", messagesError.code);
          return respond(500, { error: "Could not load your support messages." }, origin);
        }
        return respond(200, { conversation, messages: messages ?? [] }, origin);
      }

      if (action === "support_send") {
        const message = typeof input.message === "string" ? input.message.trim() : "";
        if (!message || message.length > 2000) {
          return respond(400, { error: "Messages must be between 1 and 2,000 characters." }, origin);
        }

        const { data: conversation, error: conversationError } = await adminClient
          .from("support_conversations")
          .upsert(
            { profile_id: user.userId, status: "open", updated_at: new Date().toISOString() },
            { onConflict: "profile_id" },
          )
          .select("id")
          .single();
        if (conversationError || !conversation) {
          console.error("Support conversation create failed", conversationError?.code);
          return respond(500, { error: "Could not start your support conversation." }, origin);
        }

        const { data: savedMessage, error: messageError } = await adminClient
          .from("support_messages")
          .insert({
            conversation_id: conversation.id,
            sender_id: user.userId,
            sender_role: "user",
            message,
          })
          .select("id, sender_role, message, created_at")
          .single();
        if (messageError || !savedMessage) {
          console.error("Support message save failed", messageError?.code);
          return respond(500, { error: "Could not send your support message." }, origin);
        }
        return respond(200, { conversationId: conversation.id, message: savedMessage }, origin);
      }

      if (action === "allocate_pet_stat") {
        const ownedPetId = input.ownedPetId;
        const stat = typeof input.stat === "string" ? input.stat : "";
        if (!isUuid(ownedPetId) || !["attack", "defense", "hp"].includes(stat)) {
          return respond(400, { error: "Choose a pet and a valid stat to increase." }, origin);
        }
        const { data, error } = await adminClient.rpc("allocate_owned_pet_stat", {
          p_user_id: user.userId,
          p_owned_pet_id: ownedPetId,
          p_stat: stat,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Pet does not belong to this account",
            "No unspent stat points remain",
            "Choose attack, defense, or hp",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Pet stat allocation failed", error.code);
          return respond(500, { error: "Could not allocate the pet's stat point." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "use_combat_item") {
        const ownedPetId = input.ownedPetId;
        const itemType = typeof input.itemType === "string" ? input.itemType : "";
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
        if (!isUuid(ownedPetId) || !combatItems.has(itemType)) {
          return respond(400, { error: "Choose a pet and a valid item." }, origin);
        }
        const { data, error } = await adminClient.rpc("use_owned_pet_combat_item", {
          p_user_id: user.userId,
          p_owned_pet_id: ownedPetId,
          p_item_type: itemType,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Pet does not belong to this account",
            "Not enough crafting materials",
            "This pet has no damaged World Boss HP to heal",
            "This pet is already at level 50",
            "This pet has no World Boss fighter this week",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Pet combat item use failed", error.code);
          return respond(500, { error: "Could not use that pet item." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "redeem_referral_coin") {
        const { data, error } = await adminClient.rpc("redeem_inventory_referral_coin", {
          p_user_id: user.userId,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Not enough crafting materials",
            "Referral Coin balance limit reached",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Referral Coin redemption failed", error.code);
          return respond(500, { error: "Could not redeem the Referral Coin." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "withdrawal_list") {
        const { data: requests, error } = await adminClient
          .from("withdrawal_requests")
          .select("id, amount_pesos, gcash_name, gcash_number, status, created_at, reviewed_at, paid_at")
          .eq("profile_id", user.userId)
          .order("created_at", { ascending: false })
          .limit(50);
        if (error) {
          console.error("Member withdrawal list failed", error.code);
          return respond(500, { error: "Could not load withdrawal requests." }, origin);
        }
        return respond(200, { requests: requests ?? [] }, origin);
      }

      if (action === "purchase_shop_item") {
        if (!isUuid(input.itemId)) {
          return respond(400, { error: "Choose a valid shop item." }, origin);
        }
        const { data, error } = await adminClient.rpc("purchase_shop_item", {
          p_user_id: user.userId,
          p_shop_item_id: input.itemId,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Shop item is not available",
            "This item is out of stock",
            "Not enough MochiPoints",
            "Not enough Referral Coins",
            "Not enough Withdrawal Slips",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Shop item purchase failed", error.code);
          return respond(500, { error: "Could not complete the item purchase." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "buy_withdrawal_slips") {
        const bundle = typeof input.bundle === "number" ? input.bundle : Number.NaN;
        if (bundle !== 1 && bundle !== 2) {
          return respond(400, { error: "Choose a one- or two-slip bundle." }, origin);
        }
        const { data, error } = await adminClient.rpc("buy_withdrawal_slips", {
          p_user_id: user.userId,
          p_bundle: bundle,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Not enough Referral Coins",
            "Choose a one- or two-slip bundle",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Withdrawal slip purchase failed", error.code);
          return respond(500, { error: "Could not buy withdrawal slips." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "create_withdrawal_request") {
        const amount = typeof input.amountPesos === "number" ? input.amountPesos : Number.NaN;
        const gcashName = typeof input.gcashName === "string" ? input.gcashName : "";
        const gcashNumber = typeof input.gcashNumber === "string" ? input.gcashNumber : "";
        if (!Number.isSafeInteger(amount) || ![500, 1000].includes(amount)) {
          return respond(400, { error: "Choose a ₱500 or ₱1,000 withdrawal." }, origin);
        }
        const { data, error } = await adminClient.rpc("create_withdrawal_request", {
          p_user_id: user.userId,
          p_amount_pesos: amount,
          p_gcash_name: gcashName,
          p_gcash_number: gcashNumber,
        });
        if (error) {
          const message = petActionError(error, [
            "Choose a ₱500 or ₱1,000 withdrawal",
            "Enter the GCash account name",
            "Enter a valid 11-digit GCash mobile number",
            "Approved account required",
            "You already have a pending withdrawal request",
            "Not enough MochiPoints for this withdrawal",
            "Not enough withdrawal slips for this request",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Withdrawal request creation failed", error.code);
          return respond(500, { error: "Could not submit the withdrawal request." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "collect_earnings") {
        const { data, error } = await adminClient.rpc("accrue_active_pet_points", {
          p_user_id: user.userId,
        });
        if (error) {
          console.error("Passive Mochipet earnings failed", error.code);
          return respond(500, { error: "Could not update MochiPoint earnings." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "open_gift") {
        const { data, error } = await adminClient.rpc("open_referred_gift_box", {
          p_user_id: user.userId,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "No referred gift box in inventory",
            "No common pets are available",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Gift box opening failed", error.code);
          return respond(500, { error: "Could not open the gift box." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "open_welcome_gift") {
        const { data, error } = await adminClient.rpc("open_welcome_gift_box", {
          p_user_id: user.userId,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "No Welcome Gift Box in inventory",
            "No common pets are available",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Welcome gift box opening failed", error.code);
          return respond(500, { error: "Could not open the Welcome Gift Box." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (
        action === "world_boss_state" ||
        action === "join_world_boss" ||
        action === "use_world_boss_revive_pill"
      ) {
        const ownedPetId = input.ownedPetId;
        if (action !== "world_boss_state" && !isUuid(ownedPetId)) {
          return respond(400, { error: "Choose a valid pet for the World Boss." }, origin);
        }
        const { data, error } = await adminClient.rpc(
          action === "world_boss_state"
            ? "world_boss_state"
            : action === "join_world_boss"
              ? "join_world_boss"
              : "use_world_boss_revive_pill",
          action === "world_boss_state"
            ? { p_user_id: user.userId }
            : { p_user_id: user.userId, p_owned_pet_id: ownedPetId },
        );
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Choose an active pet for the World Boss",
            "You already joined this week's World Boss",
            "Your current World Boss pet must faint before another can join",
            "This pet already joined this week; use a Revive Pill if it fainted",
            "The World Boss has already been defeated",
            "The World Boss raid has ended",
            "This pet has not joined the current World Boss raid",
            "This pet has not fainted",
            "You need a Revive Pill to revive this pet",
            "Not enough crafting materials",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("World Boss action failed", error.code);
          return respond(500, { error: "Could not update the World Boss." }, origin);
        }
        const bossState = data as Record<string, unknown>;
        const weekStart = bossState.weekStartsAt;
        if (typeof weekStart !== "string") {
          console.error("World Boss returned an invalid week start");
          return respond(500, { error: "Could not update the World Boss." }, origin);
        }

        const participants: Array<{
          profile_id: string;
          owned_pet_id: string;
          pet_name: string;
          total_damage: number;
          is_fighting: boolean;
        }> = [];
        const participantPageSize = 500;
        for (let offset = 0; ; offset += participantPageSize) {
          const { data: participantPage, error: participantsError } = await adminClient
            .from("world_boss_fighters")
            .select("profile_id, owned_pet_id, pet_name, total_damage, is_fighting")
            .eq("week_start", weekStart)
            .order("total_damage", { ascending: false })
            .order("profile_id")
            .order("id")
            .range(offset, offset + participantPageSize - 1);
          if (participantsError) {
            console.error("World Boss participant lookup failed", participantsError.code);
            return respond(500, { error: "Could not load World Boss participants." }, origin);
          }
          participants.push(...(participantPage ?? []));
          if ((participantPage?.length ?? 0) < participantPageSize) break;
        }

        const nicknameByProfileId = new Map<string, string | null>();
        const participantIds = [...new Set(participants.map((participant) => participant.profile_id))];
        const profilePageSize = 100;
        for (let offset = 0; offset < participantIds.length; offset += profilePageSize) {
          const { data: profiles, error: profilesError } = await adminClient
            .from("profiles")
            .select("id, nickname")
            .in("id", participantIds.slice(offset, offset + profilePageSize));
          if (profilesError) {
            console.error("World Boss nickname lookup failed", profilesError.code);
            return respond(500, { error: "Could not load World Boss nicknames." }, origin);
          }
          for (const profile of profiles ?? []) {
            nicknameByProfileId.set(profile.id, profile.nickname);
          }
        }
        const allParticipants = participants.map((participant) => ({
          nickname: nicknameByProfileId.get(participant.profile_id) ?? "Mochipets member",
          petName: participant.pet_name,
          damage: participant.total_damage,
        }));
        const fightingByPetId = new Map(
          participants.map((participant) => [participant.owned_pet_id, participant.is_fighting]),
        );
        const leaderboard = (
          Array.isArray(bossState.leaderboard) ? bossState.leaderboard : []
        ).map((entry) => {
          const leader = entry as Record<string, unknown>;
          const profileId = typeof leader.profileId === "string" ? leader.profileId : "";
          return {
            nickname: nicknameByProfileId.get(profileId) ?? "Mochipets member",
            petCount: Number(leader.petCount) || 0,
            damage: Number(leader.damage) || 0,
          };
        });
        return respond(
          200,
          {
            ...bossState,
            nickname: nicknameByProfileId.get(user.userId) ?? null,
            userPets: Array.isArray(bossState.userPets)
              ? (bossState.userPets as Array<Record<string, unknown>>).map((pet) => ({
                  ...pet,
                  fighting: fightingByPetId.get(String(pet.ownedPetId)) ?? false,
                }))
              : [],
            participants: allParticipants,
            leaderboard,
          },
          origin,
        );
      }

      if (action === "delete_inventory_item") {
        const itemType = input.itemType;
        if (
          typeof itemType !== "string" ||
          (!/^[a-z0-9_]{1,80}$/.test(itemType) &&
            !/^shop_item_[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(itemType))
        ) {
          return respond(400, { error: "Invalid inventory item." }, origin);
        }
        const { data, error } = await adminClient.rpc("delete_inventory_item", {
          p_user_id: user.userId,
          p_item_type: itemType,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Inventory item not found",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Inventory item deletion failed", error.code);
          return respond(500, { error: "Could not delete that inventory item." }, origin);
        }
        return respond(200, { remaining: data }, origin);
      }

      const gameAction = {
        craft_item: {
          rpc: "craft_game_item",
          args: { p_recipe: input.recipe },
          errors: [
            "Approved account required",
            "Unknown crafting recipe",
            "Not enough crafting materials",
          ],
          validate: typeof input.recipe === "string" &&
            /^[a-z0-9_]{1,60}$/.test(input.recipe),
          invalid: "Choose a valid crafting recipe.",
          message: "Could not craft that item.",
        },
        care_pet: {
          rpc: "care_for_owned_pet",
          args: { p_owned_pet_id: input.ownedPetId, p_item_type: input.itemType },
          errors: [
            "Approved account required",
            "This item cannot be used for pet care",
            "Pet does not belong to this account",
            "This pet is already fully cared for",
            "Not enough crafting materials",
          ],
          validate: isUuid(input.ownedPetId) &&
            typeof input.itemType === "string" &&
            ["mochi_treat", "grooming_brush"].includes(input.itemType),
          invalid: "Choose a pet and a care item.",
          message: "Could not care for that pet.",
        },
        equip_decor: {
          rpc: "equip_home_decor",
          args: { p_item_type: input.itemType },
          errors: [
            "Approved account required",
            "This item cannot be equipped",
            "Not enough crafting materials",
          ],
          validate: typeof input.itemType === "string" &&
            ["decor_soft_bed", "decor_plush_toy", "decor_star_lamp"].includes(input.itemType),
          invalid: "Choose a valid decoration.",
          message: "Could not equip that decoration.",
        },
        start_expedition: {
          rpc: "start_pet_expedition",
          args: { p_owned_pet_id: input.ownedPetId },
          errors: [
            "Approved account required",
            "Claim your current expedition before starting another",
            "Choose an idle pet for an expedition",
          ],
          validate: isUuid(input.ownedPetId),
          invalid: "Choose an idle pet for the expedition.",
          message: "Could not start the expedition.",
        },
        claim_expedition: {
          rpc: "claim_pet_expedition",
          args: { p_expedition_id: input.expeditionId },
          errors: [
            "Approved account required",
            "Expedition not found",
            "Expedition reward already claimed",
            "Your pet is still exploring",
          ],
          validate: isUuid(input.expeditionId),
          invalid: "Choose a valid expedition.",
          message: "Could not claim the expedition reward.",
        },
        start_incubation: {
          rpc: "start_egg_incubation",
          args: { p_incubator_type: input.incubatorType },
          errors: [
            "Approved account required",
            "Choose a valid incubator",
            "Hatch or collect your current egg before starting another",
            "Not enough crafting materials",
          ],
          validate: typeof input.incubatorType === "string" &&
            ["basic_incubator", "cozy_incubator", "advanced_incubator"].includes(
              input.incubatorType,
            ),
          invalid: "Choose an incubator.",
          message: "Could not start egg incubation.",
        },
        hatch_egg: {
          rpc: "hatch_incubated_egg",
          args: { p_incubation_id: input.incubationId },
          errors: [
            "Approved account required",
            "Incubation not found",
            "This egg has already hatched",
            "The egg is still incubating",
            "No common pets are available",
          ],
          validate: isUuid(input.incubationId),
          invalid: "Choose a valid incubation.",
          message: "Could not hatch the egg.",
        },
        hatch_with_syringe: {
          rpc: "hatch_egg_with_syringe",
          args: { p_syringe_type: input.syringeType },
          errors: [
            "Approved account required",
            "Invalid syringe type",
            "Not enough crafting materials",
            "No pets of that rarity are available",
          ],
          validate: typeof input.syringeType === "string" &&
            ["syringe_sss", "syringe_s", "syringe_a", "syringe_b", "syringe_c", "syringe_d"]
              .includes(input.syringeType),
          invalid: "Choose a valid syringe.",
          message: "Could not hatch the egg with that syringe.",
        },
        use_mochi_bun: {
          rpc: "use_mochi_bun",
          args: { p_owned_pet_id: input.ownedPetId },
          errors: [
            "Approved account required",
            "Pet does not belong to this account",
            "Choose an active pet",
            "Not enough crafting materials",
          ],
          validate: isUuid(input.ownedPetId),
          invalid: "Choose an active pet to boost.",
          message: "Could not use the Mochi Bun.",
        },
      }[action as
        | "craft_item"
        | "care_pet"
        | "equip_decor"
        | "start_expedition"
        | "claim_expedition"
        | "start_incubation"
        | "hatch_egg"
        | "hatch_with_syringe"
        | "use_mochi_bun"];

      if (gameAction) {
        if (!gameAction.validate) {
          return respond(400, { error: gameAction.invalid }, origin);
        }
        const { data, error } = await adminClient.rpc(gameAction.rpc, {
          p_user_id: user.userId,
          ...gameAction.args,
        });
        if (error) {
          const message = petActionError(error, gameAction.errors);
          if (message) return respond(400, { error: message }, origin);
          console.error(`${action} failed`, error.code);
          return respond(500, { error: gameAction.message }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (!["purchase", "activate", "deactivate", "merge", "sell"].includes(action)) {
        return respond(400, { error: "Unknown game action." }, origin);
      }

      const idField = action === "purchase" ? "petId" : "ownedPetId";
      const itemId = input[idField];
      if (!isUuid(itemId)) {
        return respond(400, { error: "Invalid pet ID." }, origin);
      }

      if (action === "purchase") {
        const { error: earningsError } = await adminClient.rpc("accrue_active_pet_points", {
          p_user_id: user.userId,
        });
        if (earningsError) {
          console.error("Pre-purchase earnings update failed", earningsError.code);
          return respond(500, { error: "Could not update your MochiPoint balance." }, origin);
        }

        const { data, error } = await adminClient.rpc("purchase_pet", {
          p_user_id: user.userId,
          p_pet_id: itemId,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Pet is not available",
            "This pet is out of stock",
            "Not enough MochiPoints",
            "Not enough Referral Coins",
            "Not enough Withdrawal Slips",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Pet purchase failed", error.code);
          return respond(500, { error: "Could not complete the pet purchase." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "merge") {
        const ownedPetId = input.ownedPetId;
        const partnerPetId = input.partnerPetId;
        if (!isUuid(ownedPetId) || !isUuid(partnerPetId)) {
          return respond(400, { error: "Invalid pet ID." }, origin);
        }

        const { data, error } = await adminClient.rpc("merge_owned_pets", {
          p_user_id: user.userId,
          p_first_pet_id: ownedPetId,
          p_second_pet_id: partnerPetId,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Choose two different pets",
            "Pet does not belong to this account",
            "Both pets must be idle before they can merge",
            "Pets must be the same species and rarity",
            "Godly pets cannot be merged further",
            "MochiPoint balance limit reached",
            "Claim your pet expedition before changing this pet",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Pet merge failed", error.code);
          return respond(500, { error: "Could not merge those pets." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      if (action === "sell") {
        const { data, error } = await adminClient.rpc("sell_owned_pet", {
          p_user_id: user.userId,
          p_owned_pet_id: itemId,
        });
        if (error) {
          const message = petActionError(error, [
            "Approved account required",
            "Pet does not belong to this account",
            "Shop stock is full",
            "MochiPoint balance limit reached",
            "Claim your pet expedition before changing this pet",
          ]);
          if (message) return respond(400, { error: message }, origin);
          console.error("Pet sale failed", error.code);
          return respond(500, { error: "Could not sell that pet." }, origin);
        }
        return respond(200, data as Record<string, unknown>, origin);
      }

      const { data, error } = await adminClient.rpc("set_owned_pet_active", {
        p_user_id: user.userId,
        p_owned_pet_id: itemId,
        p_is_active: action === "activate",
      });
      if (error) {
        const message = petActionError(error, [
          "Approved account required",
          "Pet does not belong to this account",
          "You can have up to 6 active pets. Set one to idle first.",
          "Claim your pet expedition before changing this pet",
        ]);
        if (message) return respond(400, { error: message }, origin);
        console.error("Pet activation failed", error.code);
        return respond(500, { error: "Could not update that pet." }, origin);
      }
      return respond(200, data as Record<string, unknown>, origin);
    }

    const authorization = await requireAdmin(request);
    if ("error" in authorization) {
      return respond(403, { error: authorization.error }, origin);
    }

    if (action === "support_admin_list") {
      const { data: conversations, error: conversationsError } = await adminClient
        .from("support_conversations")
        .select("id, profile_id, status, created_at, updated_at")
        .order("updated_at", { ascending: false })
        .limit(250);
      if (conversationsError) {
        console.error("Admin support conversation list failed", conversationsError.code);
        return respond(500, { error: "Could not load support conversations." }, origin);
      }

      const conversationIds = (conversations ?? []).map((conversation) => conversation.id);
      const profileIds = [...new Set((conversations ?? []).map((conversation) => conversation.profile_id))];
      const [profilesResult, messagesResult] = await Promise.all([
        profileIds.length
          ? adminClient.from("profiles").select("id, email, nickname").in("id", profileIds)
          : Promise.resolve({ data: [], error: null }),
        conversationIds.length
          ? adminClient
            .from("support_messages")
            .select("conversation_id, sender_role, message, created_at")
            .in("conversation_id", conversationIds)
            .order("created_at", { ascending: false })
            .limit(1000)
          : Promise.resolve({ data: [], error: null }),
      ]);
      if (profilesResult.error) {
        console.error("Support account lookup failed", profilesResult.error.code);
        return respond(500, { error: "Could not load support account details." }, origin);
      }
      if (messagesResult.error) {
        console.error("Support latest message lookup failed", messagesResult.error.code);
        return respond(500, { error: "Could not load recent support messages." }, origin);
      }

      const profileById = new Map((profilesResult.data ?? []).map((profile) => [profile.id, profile]));
      const latestMessageByConversation = new Map();
      for (const message of messagesResult.data ?? []) {
        if (!latestMessageByConversation.has(message.conversation_id)) {
          latestMessageByConversation.set(message.conversation_id, message);
        }
      }
      return respond(200, {
        conversations: (conversations ?? []).map((conversation) => ({
          ...conversation,
          member: profileById.get(conversation.profile_id) ?? null,
          latestMessage: latestMessageByConversation.get(conversation.id) ?? null,
        })),
      }, origin);
    }

    if (action === "support_admin_thread") {
      const conversationId = typeof input.conversationId === "string" ? input.conversationId : "";
      if (!isUuid(conversationId)) {
        return respond(400, { error: "Choose a support conversation." }, origin);
      }
      const { data: conversation, error: conversationError } = await adminClient
        .from("support_conversations")
        .select("id, profile_id, status")
        .eq("id", conversationId)
        .maybeSingle();
      if (conversationError) {
        console.error("Admin support thread lookup failed", conversationError.code);
        return respond(500, { error: "Could not load that support conversation." }, origin);
      }
      if (!conversation) return respond(404, { error: "Support conversation not found." }, origin);

      const [profileResult, messagesResult] = await Promise.all([
        adminClient
          .from("profiles")
          .select("id, email, nickname")
          .eq("id", conversation.profile_id)
          .maybeSingle(),
        adminClient
          .from("support_messages")
          .select("id, sender_id, sender_role, message, created_at")
          .eq("conversation_id", conversationId)
          .order("created_at", { ascending: true })
          .limit(200),
      ]);
      if (profileResult.error) {
        console.error("Support member lookup failed", profileResult.error.code);
        return respond(500, { error: "Could not load the member for this conversation." }, origin);
      }
      if (messagesResult.error) {
        console.error("Support thread messages lookup failed", messagesResult.error.code);
        return respond(500, { error: "Could not load support messages." }, origin);
      }
      return respond(200, {
        conversation,
        member: profileResult.data,
        messages: messagesResult.data ?? [],
      }, origin);
    }

    if (action === "support_admin_reply") {
      const conversationId = typeof input.conversationId === "string" ? input.conversationId : "";
      const message = typeof input.message === "string" ? input.message.trim() : "";
      if (!isUuid(conversationId)) {
        return respond(400, { error: "Choose a support conversation." }, origin);
      }
      if (!message || message.length > 2000) {
        return respond(400, { error: "Replies must be between 1 and 2,000 characters." }, origin);
      }
      const { data: conversation, error: conversationError } = await adminClient
        .from("support_conversations")
        .select("id")
        .eq("id", conversationId)
        .maybeSingle();
      if (conversationError) {
        console.error("Support reply conversation lookup failed", conversationError.code);
        return respond(500, { error: "Could not load that support conversation." }, origin);
      }
      if (!conversation) return respond(404, { error: "Support conversation not found." }, origin);

      const { data: savedMessage, error: messageError } = await adminClient
        .from("support_messages")
        .insert({
          conversation_id: conversationId,
          sender_id: authorization.adminId,
          sender_role: "admin",
          message,
        })
        .select("id, sender_role, message, created_at")
        .single();
      if (messageError || !savedMessage) {
        console.error("Support reply save failed", messageError?.code);
        return respond(500, { error: "Could not send the support reply." }, origin);
      }
      return respond(200, { message: savedMessage }, origin);
    }

    if (action === "point_history_list") {
      const selectedUserId = typeof input.userId === "string" ? input.userId : "";
      if (selectedUserId && !isUuid(selectedUserId)) {
        return respond(400, { error: "Choose a valid member account." }, origin);
      }

      const { data: members, error: membersError } = await adminClient
        .from("profiles")
        .select("id, email, nickname")
        .eq("role", "user")
        .order("created_at", { ascending: false })
        .limit(250);
      if (membersError) {
        console.error("Point history member lookup failed", membersError.code);
        return respond(500, { error: "Could not load member accounts for point history." }, origin);
      }
      const memberIds = (members ?? []).map((member) => member.id);
      if (selectedUserId && !memberIds.includes(selectedUserId)) {
        return respond(404, { error: "That member account could not be found." }, origin);
      }

      let transactions: Array<{
        id: number;
        profile_id: string;
        amount: number;
        note: string;
        created_at: string;
      }> = [];
      if (selectedUserId) {
        const { data, error } = await adminClient
          .from("point_transactions")
          .select("id, profile_id, amount, note, created_at")
          .eq("profile_id", selectedUserId)
          .order("created_at", { ascending: false })
          .limit(100);
        if (error) {
          console.error("Admin point history lookup failed", error.code);
          return respond(500, { error: "Could not load MochiPoints activity." }, origin);
        }
        transactions = data ?? [];
      } else if (memberIds.length) {
        const { data, error } = await adminClient
          .from("point_transactions")
          .select("id, profile_id, amount, note, created_at")
          .in("profile_id", memberIds)
          .order("created_at", { ascending: false })
          .limit(100);
        if (error) {
          console.error("Admin point history lookup failed", error.code);
          return respond(500, { error: "Could not load MochiPoints activity." }, origin);
        }
        transactions = data ?? [];
      }

      const profileById = new Map((members ?? []).map((profile) => [profile.id, profile]));
      return respond(200, {
        members: members ?? [],
        transactions: transactions.map((entry) => {
          const profile = profileById.get(entry.profile_id);
          return {
            ...entry,
            email: profile?.email ?? "",
            nickname: profile?.nickname ?? null,
          };
        }),
      }, origin);
    }

    if (
      action === "world_boss_admin_state" ||
      action === "world_boss_admin_adjust" ||
      action === "world_boss_admin_reopen" ||
      action === "world_boss_admin_settings" ||
      action === "world_boss_admin_attack_now" ||
      action === "world_boss_admin_earthquake_now"
    ) {
      let amount = 0;
      if (action === "world_boss_admin_adjust") {
        amount = Number(input.amount);
        if (!Number.isSafeInteger(amount) || amount === 0 || Math.abs(amount) > 100000) {
          return respond(400, { error: "Enter an HP adjustment from 1 to 100,000." }, origin);
        }
      }

      let settings: Record<string, unknown> = {};
      if (action === "world_boss_admin_settings") {
        const inputSettings = input.settings;
        if (
          !inputSettings
          || typeof inputSettings !== "object"
          || Array.isArray(inputSettings)
        ) {
          return respond(400, { error: "World Boss settings must be an object." }, origin);
        }
        settings = inputSettings as Record<string, unknown>;

        const booleanKeys = ["normalAttackEnabled", "earthquakeEnabled"];
        const integerKeys = [
          "normalAttackIntervalMinutes",
          "normalAttackBaseDamagePercent",
          "normalAttackMinDamagePercent",
          "earthquakeTriggerPercent",
          "earthquakeBaseDamagePercent",
          "earthquakeMinDamagePercent",
        ];
        if (
          !booleanKeys.every((key) => typeof settings[key] === "boolean")
          || !integerKeys.every((key) => Number.isSafeInteger(settings[key]))
        ) {
          return respond(400, { error: "Provide every World Boss attack and skill setting." }, origin);
        }

        const attackInterval = settings.normalAttackIntervalMinutes as number;
        const attackBase = settings.normalAttackBaseDamagePercent as number;
        const attackMin = settings.normalAttackMinDamagePercent as number;
        const earthquakeTrigger = settings.earthquakeTriggerPercent as number;
        const earthquakeBase = settings.earthquakeBaseDamagePercent as number;
        const earthquakeMin = settings.earthquakeMinDamagePercent as number;
        if (
          attackInterval < 1
          || attackInterval > 1440
          || attackMin < 1
          || attackMin > attackBase
          || attackBase > 100
          || earthquakeTrigger < 1
          || earthquakeTrigger > 100
          || earthquakeMin < 1
          || earthquakeMin > earthquakeBase
          || earthquakeBase > 100
        ) {
          return respond(400, { error: "World Boss settings are outside their allowed ranges." }, origin);
        }
      }

      const { data, error } = await adminClient.rpc("admin_control_world_boss", {
        p_admin_id: authorization.adminId,
        p_action: action === "world_boss_admin_adjust"
          ? "adjust"
          : action === "world_boss_admin_reopen"
            ? "reopen"
            : action === "world_boss_admin_settings"
              ? "settings"
              : action === "world_boss_admin_attack_now"
                ? "attack_now"
                : action === "world_boss_admin_earthquake_now"
                  ? "earthquake_now"
                  : "state",
        p_amount: amount,
        p_settings: settings,
      });
      if (error) {
        const message = petActionError(error, [
          "Approved administrator required",
          "World Boss HP adjustment must be between 1 and 100000",
          "Cannot adjust a defeated World Boss; reopen the raid first",
          "Only a defeated World Boss can be reopened",
          "Cannot attack with a defeated World Boss",
          "No living raid pet is available for the boss attack",
          "Earthquake has already been used this week",
          "Cannot use Earthquake after the World Boss is defeated",
          "No living raid pet is available for Earthquake",
          "World Boss settings must be an object",
          "All World Boss attack and skill settings are required",
          "World Boss settings are outside allowed ranges",
        ]);
        if (message) return respond(400, { error: message }, origin);
        console.error("World Boss administration failed", error.code);
        return respond(500, { error: "Could not update the World Boss." }, origin);
      }
      return respond(200, data as Record<string, unknown>, origin);
    }

    if (action === "withdrawal_admin_list") {
      const { data: requests, error } = await adminClient
        .from("withdrawal_requests")
        .select("id, profile_id, amount_pesos, gcash_name, gcash_number, status, created_at, reviewed_at, paid_at")
        .order("created_at", { ascending: false })
        .limit(250);
      if (error) {
        console.error("Admin withdrawal list failed", error.code);
        return respond(500, { error: "Could not load withdrawal requests." }, origin);
      }
      const profileIds = [...new Set((requests ?? []).map((request) => request.profile_id))];
      const { data: profiles, error: profilesError } = profileIds.length
        ? await adminClient
          .from("profiles")
          .select("id, email")
          .in("id", profileIds)
        : { data: [], error: null };
      if (profilesError) {
        console.error("Withdrawal account lookup failed", profilesError.code);
        return respond(500, { error: "Could not load withdrawal account details." }, origin);
      }
      const profileEmails = new Map((profiles ?? []).map((profile) => [profile.id, profile.email]));
      return respond(200, {
        requests: (requests ?? []).map((request) => ({
          ...request,
          email: profileEmails.get(request.profile_id) ?? "Account deleted",
        })),
      }, origin);
    }

    if (action === "review_withdrawal") {
      const requestId = typeof input.requestId === "string" ? input.requestId : "";
      const reviewAction = typeof input.reviewAction === "string" ? input.reviewAction : "";
      if (!isUuid(requestId)) return respond(400, { error: "Invalid withdrawal request." }, origin);
      if (!["approve", "reject", "paid"].includes(reviewAction)) {
        return respond(400, { error: "Choose a valid withdrawal action." }, origin);
      }
      const { data, error } = await adminClient.rpc("review_withdrawal_request", {
        p_request_id: requestId,
        p_admin_id: authorization.adminId,
        p_action: reviewAction,
      });
      if (error) {
        const message = petActionError(error, [
          "Approved administrator required",
          "Withdrawal request not found",
          "Only pending withdrawal requests can be rejected",
          "Only pending withdrawal requests can be approved",
          "Approve the withdrawal before marking it paid",
          "Approved member account required",
          "Member does not have enough MochiPoints to approve this withdrawal",
          "Member does not have enough withdrawal slips to approve this request",
        ]);
        if (message) return respond(400, { error: message }, origin);
        console.error("Withdrawal review failed", error.code);
        return respond(500, { error: "Could not update the withdrawal request." }, origin);
      }
      return respond(200, data as Record<string, unknown>, origin);
    }

    if (action === "catalog_list") {
      const { data: pets, error } = await adminClient
        .from("pet_catalog")
        .select("id, name, description, image_key, rarity, points_per_hour, price_points, price_referral_coins, price_withdrawal_slips, stock, is_active")
        .eq("hatch_only", false)
        .order("created_at", { ascending: true })
        .limit(250);
      if (error) {
        console.error("Pet catalog lookup failed", error.code);
        return respond(500, { error: "Could not load the pet shop listings." }, origin);
      }
      return respond(200, { pets: pets ?? [] }, origin);
    }

    if (action === "catalog_create" || action === "catalog_update") {
      const petValues = readPetValues(input);
      if ("error" in petValues) return respond(400, { error: petValues.error }, origin);

      if (action === "catalog_create") {
        const { error } = await adminClient.from("pet_catalog").insert(petValues.values);
        if (error) {
          console.error("Pet listing creation failed", error.code);
          return respond(500, { error: "Could not add that pet listing." }, origin);
        }
        return respond(200, { success: "Pet listing added." }, origin);
      }

      if (!isUuid(input.petId)) return respond(400, { error: "Invalid pet ID." }, origin);
      const { data: pet, error } = await adminClient
        .from("pet_catalog")
        .update({ ...petValues.values, updated_at: new Date().toISOString() })
        .eq("id", input.petId)
        .eq("hatch_only", false)
        .select("id")
        .maybeSingle();
      if (error) {
        console.error("Pet listing update failed", error.code);
        return respond(500, { error: "Could not update that pet listing." }, origin);
      }
      if (!pet) return respond(404, { error: "Pet listing not found." }, origin);
      return respond(200, { success: "Pet listing updated." }, origin);
    }

    if (action === "shop_items_list") {
      const { data: items, error } = await adminClient
        .from("shop_items")
        .select("id, item_type, name, description, price_points, price_referral_coins, price_withdrawal_slips, stock, is_active")
        .not("item_type", "is", null)
        .order("created_at", { ascending: true })
        .limit(250);
      if (error) {
        console.error("Shop item lookup failed", error.code);
        return respond(500, { error: "Could not load additional shop items." }, origin);
      }
      return respond(200, { items: items ?? [] }, origin);
    }

    if (action === "shop_item_create" || action === "shop_item_update") {
      const itemValues = readShopItemValues(input);
      if ("error" in itemValues) return respond(400, { error: itemValues.error }, origin);

      if (action === "shop_item_create") {
        const { error } = await adminClient.from("shop_items").insert(itemValues.values);
        if (error) {
          if (error.code === "23505") {
            return respond(
              409,
              { error: "That item already has a shop listing. Edit it below instead." },
              origin,
            );
          }
          console.error("Shop item creation failed", error.code);
          return respond(500, { error: "Could not add that shop item." }, origin);
        }
        return respond(200, { success: "Shop item added." }, origin);
      }

      if (!isUuid(input.itemId)) return respond(400, { error: "Invalid shop item ID." }, origin);
      const { data: existingItem, error: existingItemError } = await adminClient
        .from("shop_items")
        .select("item_type")
        .eq("id", input.itemId)
        .maybeSingle();
      if (existingItemError) {
        console.error("Shop item lookup failed", existingItemError.code);
        return respond(500, { error: "Could not load that shop item." }, origin);
      }
      if (!existingItem) return respond(404, { error: "Shop item not found." }, origin);
      if (existingItem.item_type !== itemValues.values.item_type) {
        return respond(400, { error: "A shop listing must keep its existing item type." }, origin);
      }
      const { data: item, error } = await adminClient
        .from("shop_items")
        .update({ ...itemValues.values, updated_at: new Date().toISOString() })
        .eq("id", input.itemId)
        .select("id")
        .maybeSingle();
      if (error) {
        console.error("Shop item update failed", error.code);
        return respond(500, { error: "Could not update that shop item." }, origin);
      }
      if (!item) return respond(404, { error: "Shop item not found." }, origin);
      return respond(200, { success: "Shop item updated." }, origin);
    }

    if (action === "list") {
      const [membersResult, adminRecipientsResult] = await Promise.all([
        adminClient
          .from("profiles")
          .select("id, email, nickname, status, points_balance, created_at")
          .eq("role", "user")
          .order("created_at", { ascending: false })
          .limit(250),
        adminClient
          .from("profiles")
          .select("id, email, status, created_at")
          .eq("role", "admin")
          .eq("status", "approved")
          .order("created_at", { ascending: false })
          .limit(250),
      ]);

      if (membersResult.error) {
        console.error("Member list failed", membersResult.error.code);
        return respond(500, { error: "Could not load member accounts." }, origin);
      }
      if (adminRecipientsResult.error) {
        console.error("Administrator recipient list failed", adminRecipientsResult.error.code);
        return respond(500, { error: "Could not load administrator accounts." }, origin);
      }
      const memberIds = (membersResult.data ?? []).map((member) => member.id);
      const { data: referralRows, error: referralsError } = memberIds.length
        ? await adminClient
          .from("referrals")
          .select("referred_id, inviter_id")
          .in("referred_id", memberIds)
        : { data: [], error: null };
      if (referralsError) {
        console.error("Member referrer lookup failed", referralsError.code);
        return respond(500, { error: "Could not load member referrers." }, origin);
      }
      const referrerByMemberId = new Map(
        (referralRows ?? []).map((referral) => [referral.referred_id, referral.inviter_id]),
      );
      const referrerIds = [...new Set(referrerByMemberId.values())];
      const { data: referrers, error: referrersError } = referrerIds.length
        ? await adminClient
          .from("profiles")
          .select("id, email, nickname")
          .in("id", referrerIds)
        : { data: [], error: null };
      if (referrersError) {
        console.error("Member referrer profile lookup failed", referrersError.code);
        return respond(500, { error: "Could not load member referrer details." }, origin);
      }
      const referrerById = new Map(
        (referrers ?? []).map((referrer) => [referrer.id, referrer]),
      );
      const members = await Promise.all((membersResult.data ?? []).map(async (member) => {
        const referrerId = referrerByMemberId.get(member.id);
        const referrer = referrerId ? referrerById.get(referrerId) : undefined;
        const memberWithReferrer = {
          ...member,
          referrer: referrer
            ? {
              nickname: referrer.nickname,
              email: referrer.email,
            }
            : null,
        };
        if (member.status !== "pending") {
          return { ...memberWithReferrer, paymentProofUrl: null };
        }
        const { data: proof, error: proofError } = await adminClient.storage
          .from("payment-proofs")
          .createSignedUrl(`${member.id}/proof`, 300);
        if (
          proofError &&
          proofError.statusCode !== "404" &&
          proofError.message !== "Object not found"
        ) {
          console.error("Payment proof lookup failed", proofError.message);
          return { ...memberWithReferrer, paymentProofError: true };
        }
        return { ...memberWithReferrer, paymentProofUrl: proof?.signedUrl ?? null };
      }));
      if (members.some((member) => "paymentProofError" in member)) {
        return respond(500, { error: "Could not load pending payment proofs." }, origin);
      }
      return respond(200, {
        members,
        adminRecipients: adminRecipientsResult.data ?? [],
      }, origin);
    }

    if (!["approve", "ban", "delete", "add_points", "grant_item"].includes(action)) {
      return respond(400, { error: "Unknown account action." }, origin);
    }

    const userId = typeof input.userId === "string" ? input.userId : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(userId)) {
      return respond(400, { error: "Invalid account ID." }, origin);
    }
    if (userId === authorization.adminId && !["add_points", "grant_item"].includes(action)) {
      return respond(400, { error: "You cannot modify your own administrator account here." }, origin);
    }

    const { data: target, error: targetError } = await adminClient
      .from("profiles")
      .select("id, role")
      .eq("id", userId)
      .maybeSingle();

    if (targetError) {
      console.error("Target account lookup failed", targetError.code);
      return respond(500, { error: "Could not load that account." }, origin);
    }
    const canAddPointsToSelf =
      action === "add_points" &&
      userId === authorization.adminId &&
      target?.role === "admin";
    const canGrantItemToAdmin = action === "grant_item" && target?.role === "admin";
    if (
      !target ||
      (target.role !== "user" && !canAddPointsToSelf && !canGrantItemToAdmin)
    ) {
      return respond(404, { error: "Member account not found." }, origin);
    }

    if (action === "delete") {
      const { error: deleteError } = await adminClient.auth.admin.deleteUser(userId);
      if (deleteError) {
        console.error("Auth account deletion failed", deleteError.code);
        return respond(500, { error: "Could not delete that account." }, origin);
      }
      return respond(200, { success: "Account deleted." }, origin);
    }

    if (action === "add_points") {
      const points = typeof input.points === "number" ? input.points : Number.NaN;
      const note = typeof input.note === "string" ? input.note.trim() : "";
      if (!Number.isSafeInteger(points) || points < 1 || points > 2147483647) {
        return respond(400, { error: "Enter a whole number of points greater than zero." }, origin);
      }
      if (note.length > 240) {
        return respond(400, { error: "The payment note is too long." }, origin);
      }

      const { data: balance, error: pointsError } = await adminClient.rpc(
        "admin_add_member_points",
        {
          p_user_id: userId,
          p_points: points,
          p_note: note,
          p_admin_id: authorization.adminId,
        },
      );
      if (pointsError) {
        console.error("Member points update failed", pointsError.code);
        return respond(500, { error: "Could not add points to that account." }, origin);
      }
      return respond(200, { balance }, origin);
    }

    if (action === "grant_item") {
      const itemType = typeof input.itemType === "string" ? input.itemType : "";
      const quantity = typeof input.quantity === "number" ? input.quantity : Number.NaN;
      const grantableItems = new Set([
        "referred_common_gift_box",
        "welcome_gift_box",
        "egg_shell",
        "soft_leaf",
        "cotton_boll",
        "sweet_berry",
        "driftwood",
        "moon_crystal",
        "common_egg",
        "basic_incubator",
        "cozy_incubator",
        "advanced_incubator",
        "mochi_treat",
        "grooming_brush",
        "decor_soft_bed",
        "decor_plush_toy",
        "decor_star_lamp",
        "withdrawal_slip",
        "revive_pill",
        "mochi_boss_coin",
        "syringe_sss",
        "syringe_s",
        "syringe_a",
        "syringe_b",
        "syringe_c",
        "syringe_d",
        "mochi_bun",
        "potion",
        "max_potion",
        "mochi_candy",
        "mochi_large_candy",
        "damage_juice",
        "strengthening_juice",
        "hp_juice",
        "forbidden_pill",
        "referral_coin",
      ]);
      if (!grantableItems.has(itemType)) {
        return respond(400, { error: "Choose an existing item type." }, origin);
      }
      if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > 100) {
        return respond(400, { error: "Grant quantity must be between 1 and 100." }, origin);
      }

      const newCombatItems = new Set([
        "potion",
        "max_potion",
        "mochi_candy",
        "mochi_large_candy",
        "damage_juice",
        "strengthening_juice",
        "hp_juice",
        "forbidden_pill",
        "referral_coin",
      ]);
      const { data, error } = await adminClient.rpc(
        newCombatItems.has(itemType)
          ? "admin_grant_member_combat_item"
          : "admin_grant_member_item",
        {
        p_user_id: userId,
        p_item_type: itemType,
        p_quantity: quantity,
        p_admin_id: authorization.adminId,
        },
      );
      if (error) {
        const message = petActionError(error, [
          "Grant quantity must be between 1 and 100",
          "Approved administrator required",
          "Approved member account not found",
          "Approved account not found",
          "Choose an existing item type",
        ]);
        if (message) return respond(400, { error: message }, origin);
        console.error("Member item grant failed", error.code);
        return respond(500, { error: "Could not send that item." }, origin);
      }
      return respond(200, data as Record<string, unknown>, origin);
    }

    const { error: authUpdateError } = await adminClient.auth.admin.updateUserById(userId, {
      ban_duration: action === "ban" ? "876000h" : "none",
    });
    if (authUpdateError) {
      console.error("Auth account update failed", authUpdateError.code);
      return respond(500, { error: "Could not update that account." }, origin);
    }

    const { error: profileUpdateError } = await adminClient
      .from("profiles")
      .update({ status: action === "ban" ? "banned" : "approved" })
      .eq("id", userId);

    if (profileUpdateError) {
      console.error("Profile approval update failed", profileUpdateError.code);
      return respond(500, { error: "Account access changed, but its approval status could not be saved." }, origin);
    }

    if (action === "approve") {
      const { data: approvalBonus, error: approvalBonusError } = await adminClient.rpc(
        "admin_award_approval_bonus",
        {
          p_user_id: userId,
          p_admin_id: authorization.adminId,
        },
      );
      if (approvalBonusError) {
        console.error("Approval bonus failed", approvalBonusError.code);
        return respond(500, {
          error: "Account approved, but its MochiPoints bonus could not be completed.",
        }, origin);
      }

      const { error: referralError } = await adminClient.rpc("process_referral_reward", {
        p_referred_id: userId,
        p_admin_id: authorization.adminId,
      });
      if (referralError) {
        console.error("Referral reward failed", referralError.code);
        return respond(500, {
          error: "Account approved, but its referral reward could not be completed.",
        }, origin);
      }
      const { data: welcomeGift, error: welcomeGiftError } = await adminClient.rpc(
        "admin_award_welcome_gift",
        {
          p_user_id: userId,
          p_admin_id: authorization.adminId,
        },
      );
      if (welcomeGiftError) {
        console.error("Welcome gift award failed", welcomeGiftError.code);
        return respond(500, {
          error: "Account approved, but its Welcome Gift Box could not be awarded.",
        }, origin);
      }
      return respond(200, {
        success: "Account approved.",
        approvalBonus,
        welcomeGift,
      }, origin);
    }

    return respond(200, { success: action === "ban" ? "Account banned." : "Account approved." }, origin);
  } catch (error) {
    console.error(
      "Account admin request failed",
      error instanceof Error ? error.message : "Unknown error",
    );
    return respond(500, { error: "Account request failed. Please try again." }, origin);
  }
});
