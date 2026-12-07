/* Jean’s Daily Exercises — exercise library.
   Each move: path + lvl (its step on that path), dose (sets x target, reps or seconds), equipment, health flags,
   how-to steps, tips, and a demo video key (resolved to a verified YouTube id in videos.js). */
(function () {
  const PATHS = [
    { id: "sit", name: "Squats", group: "Legs", icon: "🏋️‍♀️",
      why: "The move behind getting up from a chair, off the toilet and out of the car. Strong legs are the best protection against falls. The ladder is your handrail at first, then just a safety net." },
    { id: "step", name: "Steps & lunges", group: "Legs", icon: "🦵",
      why: "One-leg strength for stairs and curbs, and for catching yourself when you trip." },
    { id: "hinge", name: "Hips & glutes", group: "Legs", icon: "🍑",
      why: "Strong hips protect your lower back and knees and power every step. The hip hinge is also the safe way to bend down." },
    { id: "calf", name: "Calves & ankles", group: "Legs", icon: "🦶",
      why: "Strong calves and ankles push you off with every step and react first when you lose your balance." },
    { id: "push", name: "Push-ups on the ladder", group: "Upper body", icon: "🙌",
      why: "Pushing strength for getting up off the floor, opening heavy doors and catching yourself if you fall. The ladder lets you start easy and go one rung lower at a time." },
    { id: "row", name: "Rows (band & ladder)", group: "Upper body", icon: "🚣",
      why: "Pulling strength keeps the shoulders back and the upper back upright — the antidote to slouching." },
    { id: "press", name: "Arms overhead", group: "Upper body", icon: "🏋️",
      why: "For lifting things onto shelves and reaching up, and for keeping your shoulders moving freely." },
    { id: "core", name: "Core (back-safe)", group: "Core", icon: "🧱",
      why: "A strong, steady trunk for balance and a protected back. No sit-ups or crunches: they strain the spine and do little for daily life." },
    { id: "carry", name: "Carries", group: "Core", icon: "🛍️",
      why: "Shopping bags, laundry, grandchildren: grip, posture and walking strength in one exercise." },
    { id: "balance", name: "Balance at the ladder", group: "Balance", icon: "⚖️",
      why: "Balance is a skill: a few minutes most days lowers the risk of falling. Always right next to the ladder, so a rung is in reach." },
    { id: "slack", name: "Slackboard (GIBBON)", group: "Balance", icon: "🎯",
      why: "The springy line trains the quick ankle and hip reactions that stop a stumble. Set it right next to the ladder so a rung is always in reach." },
    { id: "walk", name: "Treadmill walking", group: "Walking", icon: "🚶‍♀️",
      why: "Walking builds heart and lung fitness; adding the weight vest later gives your bones a bit more load. Aim for about 150 minutes a week in total." },
    { id: "floor", name: "Down to the floor & up", group: "Everyday skills", icon: "🧘‍♀️",
      why: "Getting down to the floor and back up is one of the most useful skills there is. Practising it with the ladder makes it easy and safe — and means a fall is never a crisis." }
  ];

  /* equipment keys: ladder, band, weights (8 lb pair), vest (10 lb), treadmill, slack, mat, chair */
  const EX = [];
  function E(id, path, lvl, name, type, sets, target, o) { EX.push(Object.assign({ id, path, lvl, name, type, sets, target, rest: 60, equip: [], flags: [] }, o)); }

  /* ---------- Squats (ladder first, then weights) ---------- */
  E("ladder-squat", "sit", 1, "Squat holding the ladder", "reps", 2, 10, { equip: ["ladder"], v: "ladder-squat",
    how: ["Face the ladder and hold a rung at waist height with both hands, feet hip-width apart.",
      "Sit your hips back and down as if into a chair, as low as is comfortable.",
      "Push through your whole foot to stand tall, using your arms only as much as you need."],
    tips: ["Knees follow your toes", "Chest up, heels down"], goal: "3 × 12 with only light help from your hands" });
  E("ladder-squat-light", "sit", 2, "Squat, fingertips on a rung", "reps", 3, 12, { equip: ["ladder"], v: "ladder-squat-light",
    how: ["Fingertips resting lightly on a rung at waist height.",
      "Squat down as low as is comfortable — thighs level with your knees is plenty.",
      "Stand tall, letting your legs do all the work."],
    tips: ["Don't pull on the rung — it's there to steady you"], goal: "3 × 15 without pulling on the rung" });
  E("ladder-squat-slow", "sit", 3, "Slow squat at the ladder", "reps", 3, 10, { equip: ["ladder"], v: "ladder-squat-light",
    how: ["Hands hovering just above a rung.", "Take a slow 3 seconds to squat down: 1… 2… 3.", "Stand back up at normal speed."],
    tips: ["The slow lowering is where the strength comes from"], goal: "3 × 12, slow and steady" });
  E("goblet-squat", "sit", 4, "Goblet squat (8 lb)", "reps", 3, 10, { equip: ["weights"], v: "goblet-squat",
    how: ["Stand facing the ladder, an arm's length away, so you can grab a rung if you need to.",
      "Hold one 8 lb weight upright against your chest.",
      "Squat down as low as is comfortable — thighs level with your knees is plenty.",
      "Stand back up tall."],
    tips: ["Heels stay down", "Go only as deep as your knees and hips like"], goal: "3 × 12 with steady form" });
  E("goblet-squat-pause", "sit", 5, "Goblet squat with a pause (8 lb)", "reps", 3, 10, { equip: ["weights"], v: "goblet-squat-pause",
    how: ["Ladder in front of you, an arm's length away.", "Hold one 8 lb weight upright against your chest.", "Squat down, pause 2 seconds at the bottom, then stand tall."],
    tips: ["Stay tall through the pause — no slumping"], goal: "3 × 12 with a steady pause" });
  E("vest-goblet-squat", "sit", 6, "Goblet squat with the weight vest", "reps", 3, 10, { equip: ["weights", "vest"], v: "goblet-squat",
    how: ["Put on the 10 lb vest, snug and even.", "Hold one 8 lb weight against your chest, ladder in front of you.", "Squat as low as is comfortable, then stand tall."],
    tips: ["Same form as without the vest — if it slips, go back a step", "Skip the vest if your back hurts"], goal: "3 × 12" });
  E("ladder-one-leg-squat", "sit", 7, "One-leg squat holding the ladder", "reps", 3, 5, { side: true, equip: ["ladder"], v: "ladder-one-leg-squat",
    how: ["Face the ladder, both hands on a rung at waist height.",
      "Stand on one leg, the other foot just off the floor in front of you.",
      "Bend the standing knee and sit back a little, only as far as you can control.",
      "Push back up, using your arms as little as you can. Switch legs."],
    tips: ["A small range is fine — depth comes with time", "Knee stays in line with your toes"], goal: "3 × 8 per leg — you've mastered this path." });
  /* retired chair versions: kept only so days already saved with them still display */
  ["chair-stand-hands|Chair stand with your hands", "chair-stand|Chair stand, arms crossed", "slow-chair-stand|Slow chair stand", "goblet-chair-squat|Goblet squat to the chair (8 lb)"].forEach(x => {
    const [id, name] = x.split("|"); E(id, "sit", 0, name, "reps", 2, 10, { retired: true, v: id, how: ["Replaced by the ladder squats."] }); });

  /* ---------- Steps & lunges ---------- */
  E("ladder-march", "step", 1, "Standing march holding the ladder", "reps", 2, 20, { unit: "steps", equip: ["ladder"], v: "ladder-march",
    how: ["Stand tall facing the ladder, both hands on a rung at waist height.",
      "Lift one knee up toward hip height, lower it, then the other.",
      "Move slowly and keep standing tall."],
    tips: ["Lift only as high as is comfortable", "Light hands — let your legs do the work"],
    goal: "2 × 20 steps, standing tall, hands barely on the rung" });
  E("split-stance-dip", "step", 2, "Split-stance knee bend holding the ladder", "reps", 2, 8, { side: true, equip: ["ladder"], v: "split-stance-dip",
    how: ["Face the ladder and hold a rung at waist height.",
      "Step one foot back about a stride, back heel lifted.",
      "Bend both knees a few inches, then straighten.",
      "Do all the reps, then switch legs."],
    tips: ["Front knee stays over the ankle", "Small range is fine"],
    goal: "2 × 10 per leg, comfortably" });
  E("supported-split-squat", "step", 3, "Split squat holding the ladder", "reps", 3, 8, { side: true, equip: ["ladder"], v: "supported-split-squat",
    how: ["Hold a rung at waist height, one foot a stride behind the other.",
      "Lower straight down until your back knee is a few inches above the floor, or as low as is comfortable.",
      "Push through the front foot to come back up.",
      "Do all the reps, then switch legs."],
    tips: ["Upper body stays tall", "Front heel stays down"],
    goal: "3 × 10 per leg" });
  E("rung-step-up", "step", 4, "Step-up onto the bottom rung", "reps", 3, 8, { side: true, equip: ["ladder"], v: "rung-step-up",
    how: ["Face the ladder and hold a rung at chest height with both hands.",
      "Put one whole foot across the bottom rung (wear shoes with grip).",
      "Push through that foot to stand up; tap the other foot on the rung, then step it back down to the floor.",
      "Do all the reps on one leg, then switch."],
    tips: ["Your arms are a safety rail, not a lift", "Rung feels slippery or hurts your foot? Use the bottom stair, holding the banister"],
    goal: "3 × 10 per leg" });
  E("supported-reverse-lunge", "step", 5, "Reverse lunge holding the ladder", "reps", 3, 8, { side: true, equip: ["ladder"], v: "supported-reverse-lunge",
    how: ["Stand side-on to the ladder, near hand on a rung at waist height.",
      "Step one foot back and lower until both knees are bent.",
      "Push through the front foot to bring the back foot forward to standing.",
      "Do all the reps, then switch legs."],
    tips: ["A long enough step keeps the front knee over the ankle", "Slow and steady"],
    goal: "3 × 10 per leg" });
  E("split-squat-weight", "step", 6, "Split squat with an 8 lb weight", "reps", 3, 10, { side: true, equip: ["ladder", "weights"], v: "split-squat-weight",
    how: ["Side-on to the ladder, near hand on a rung, the 8 lb weight in the other hand.",
      "Step into a split stance and lower straight down.",
      "Push back up through the front foot.",
      "Switch sides (and hands) after all the reps."],
    tips: ["Stay tall, don't lean toward the weight"],
    goal: "3 × 12 per leg" });
  E("vest-reverse-lunge", "step", 7, "Reverse lunge with the weight vest", "reps", 3, 10, { side: true, equip: ["ladder", "vest"], v: "vest-reverse-lunge",
    how: ["Wear the vest, one hand on a rung at waist height.",
      "Step back into a lunge and push back up.",
      "Do all the reps, then switch legs."],
    tips: ["Skip the vest if your back hurts"],
    goal: "3 × 10 per leg — you've mastered this path." });

  /* ---------- Hips & glutes ---------- */
  E("bridge", "hinge", 1, "Glute bridge", "reps", 2, 10, { equip: ["mat"], flags: ["floor"], v: "bridge",
    how: ["Lie on your back on the mat, knees bent, feet flat and hip-width apart.",
      "Squeeze your buttocks and lift your hips until your body makes a straight line from shoulders to knees.",
      "Lower slowly."],
    tips: ["Push through your heels", "Don't arch your lower back at the top"],
    goal: "2 × 12" });
  E("bridge-hold", "hinge", 2, "Glute bridge with a 3-second hold", "reps", 3, 10, { equip: ["mat"], flags: ["floor"], v: "bridge-hold",
    how: ["Lift into the bridge as before.", "Hold at the top for 3 slow seconds, squeezing your buttocks.", "Lower slowly."],
    tips: ["Breathe during the hold"],
    goal: "3 × 10 with the full hold" });
  E("ladder-hinge", "hinge", 3, "Hip hinge at the ladder", "reps", 3, 10, { equip: ["ladder"], v: "ladder-hinge",
    how: ["Face the ladder, both hands on a rung at hip height, knees soft.",
      "Push your hips straight back — as if shutting a car door with your bottom — keeping your back long and flat.",
      "Go until you feel a stretch in the back of your thighs.",
      "Squeeze your buttocks to stand tall."],
    tips: ["This is the safe way to bend down: at the hips, not the waist", "Your back stays flat the whole time"],
    goal: "3 × 12 with a flat back" });
  E("db-deadlift", "hinge", 4, "Romanian deadlift (two 8 lb)", "reps", 3, 10, { equip: ["weights"], v: "db-deadlift",
    how: ["Stand tall, a weight in each hand in front of your thighs.",
      "Soften your knees and push your hips back, sliding the weights down your thighs to just below the knees.",
      "Keep your back flat; stop before it wants to round.",
      "Squeeze your buttocks to stand tall."],
    tips: ["Weights stay close to your legs", "Same movement as the hinge at the ladder"],
    goal: "3 × 12" });
  E("march-bridge", "hinge", 5, "Marching bridge", "reps", 3, 8, { side: true, equip: ["mat"], flags: ["floor"], v: "march-bridge",
    how: ["Lift into a bridge.", "Keeping your hips level, lift one foot a few inches, put it down, then the other.", "Lower after all the steps."],
    tips: ["Hips stay level — no tipping"],
    goal: "3 × 10 per side" });
  E("vest-deadlift", "hinge", 6, "Romanian deadlift with the weight vest", "reps", 3, 10, { equip: ["weights", "vest"], v: "db-deadlift",
    how: ["Wear the vest and hold a weight in each hand.", "Hinge back with a flat back, weights sliding down your thighs.", "Stand tall."],
    tips: ["Skip the vest if your back hurts"],
    goal: "3 × 12" });
  E("sl-rdl-ladder", "hinge", 7, "One-leg deadlift holding the ladder", "reps", 3, 8, { side: true, equip: ["ladder"], v: "sl-rdl-ladder",
    how: ["Stand side-on to the ladder, near hand on a rung at hip height; the 8 lb weight in the other hand if you like.",
      "Stand on the leg next to the ladder, knee soft.",
      "Hinge forward as the other leg reaches back, hips level, back flat.",
      "Come back up tall."],
    tips: ["Start without the weight", "Small range first"],
    goal: "3 × 10 per leg — you've mastered this path." });

  /* ---------- Calves & ankles ---------- */
  E("calf-raise", "calf", 1, "Calf raises holding the ladder", "reps", 2, 12, { equip: ["ladder"], v: "calf-raise",
    how: ["Face the ladder, hands on a rung at chest height.", "Rise up onto the balls of your feet as high as you can.", "Lower slowly."],
    tips: ["Weight over the big toe, not rolling out"],
    goal: "2 × 15" });
  E("slow-calf-raise", "calf", 2, "Slow calf raises", "reps", 3, 12, { equip: ["ladder"], v: "calf-raise",
    how: ["Rise up onto your toes.", "Hold 1 second at the top.", "Take 3 slow seconds to lower."],
    goal: "3 × 15" });
  E("one-leg-calf-raise", "calf", 3, "One-leg calf raise holding the ladder", "reps", 3, 8, { side: true, equip: ["ladder"], v: "one-leg-calf-raise",
    how: ["Hold a rung and lift one foot off the floor.", "Rise up onto the ball of the standing foot and lower slowly.", "Switch legs."],
    tips: ["Hands are for balance only"],
    goal: "3 × 12 per leg" });
  E("vest-calf-raise", "calf", 4, "Calf raises with the weight vest", "reps", 3, 15, { equip: ["ladder", "vest"], v: "calf-raise",
    how: ["Wear the vest, hands on a rung.", "Rise up high, lower slowly."],
    goal: "3 × 20" });
  E("heel-drop", "calf", 5, "Heel drops", "reps", 2, 10, { equip: ["ladder"], flags: ["impact"], v: "heel-drop",
    how: ["Hold a rung, stand tall.", "Rise up onto your toes.", "Let your heels drop to the floor with a firm thud.", "Rest a second, repeat."],
    tips: ["A little jolt through the heels helps the bones of the hips and legs", "Ask your doctor first if you have osteoporosis or have had a fracture"],
    goal: "Keep it up: 2 × 10, most days" });

  /* ---------- Push ---------- */
  E("wall-pushup", "push", 1, "Wall push-up", "reps", 2, 10, { v: "wall-pushup",
    how: ["Stand an arm's length from the wall, hands on it at shoulder height and shoulder-width.",
      "Bend your elbows to bring your chest toward the wall.",
      "Push back to straight arms."],
    tips: ["Body in one straight line, head to heels", "Elbows at about 45°, not sticking out"],
    goal: "2 × 15" });
  const rungTips = ["Body stays in one straight line", "Lower rung = harder. Move down when 3 × 12 feels easy"];
  E("rung-pushup-high", "push", 2, "Push-up on a chest-height rung", "reps", 3, 10, { equip: ["ladder"], v: "rung-pushup-high",
    how: ["Hold a rung at chest height, hands shoulder-width.",
      "Walk your feet back until your arms are straight and you lean in a straight line.",
      "Bend your elbows to bring your chest to the rung.",
      "Push back to straight arms."], tips: rungTips, goal: "3 × 12" });
  E("rung-pushup-waist", "push", 3, "Push-up on a waist-height rung", "reps", 3, 10, { equip: ["ladder"], v: "rung-pushup-high",
    how: ["Hands on a rung at waist height.", "Walk your feet back into a straight-line lean.", "Lower your chest to the rung and push back up."], tips: rungTips, goal: "3 × 12" });
  E("rung-pushup-thigh", "push", 4, "Push-up on a mid-thigh rung", "reps", 3, 10, { equip: ["ladder"], v: "rung-pushup-high",
    how: ["Hands on a rung at mid-thigh height.", "Feet back, body straight.", "Lower your chest to the rung and push back up."], tips: rungTips, goal: "3 × 12" });
  E("knee-pushup", "push", 5, "Knee push-up on the mat", "reps", 3, 8, { equip: ["mat"], flags: ["floor", "kneel"], v: "knee-pushup",
    how: ["On the mat on your knees (fold the mat under them), hands a bit wider than your shoulders.",
      "Walk your hands forward so your body is straight from knees to head.",
      "Lower your chest toward the floor, then push back up."],
    tips: ["Hips stay in line, not up in the air"], goal: "3 × 10" });
  E("rung-pushup-knee", "push", 6, "Push-up on a knee-height rung", "reps", 3, 8, { equip: ["ladder"], v: "rung-pushup-high",
    how: ["Hands on a rung at knee height.", "Feet back, body straight from head to heels.", "Lower your chest to the rung and push back up."], tips: rungTips, goal: "3 × 10" });
  E("pushup", "push", 7, "Full push-up", "reps", 3, 5, { equip: ["mat"], flags: ["floor"], v: "pushup",
    how: ["Hands a bit wider than your shoulders, body straight from head to heels.", "Lower your chest toward the floor.", "Push back up."],
    tips: ["Quality over quantity: 3 good ones beat 10 sagging ones"], goal: "3 × 8 — you've mastered this path." });

  /* ---------- Rows ---------- */
  const bandSetup = "Loop the band around a rung at chest height (around the rung and through itself), then tug it hard a couple of times to check it holds.";
  E("band-row", "row", 1, "Band row", "reps", 2, 12, { equip: ["ladder", "band"], v: "band-row", setup: bandSetup,
    how: ["Hold the band ends (or handles), arms straight in front of you.",
      "Step back until the band is lightly taut; stand tall, one foot slightly forward.",
      "Pull your elbows back past your ribs, squeezing your shoulder blades together.",
      "Let your arms go forward again slowly."],
    tips: ["Shoulders down, away from your ears", "Step further back for more resistance"], goal: "2 × 15" });
  E("band-row-hold", "row", 2, "Band row with a 2-second squeeze", "reps", 3, 12, { equip: ["ladder", "band"], v: "band-row-hold", setup: bandSetup,
    how: ["Row as before.", "Hold the squeeze for 2 seconds with elbows back.", "Return slowly."],
    tips: ["Chest proud, chin level"], goal: "3 × 15" });
  E("ladder-row", "row", 3, "Lean-back ladder row", "reps", 3, 10, { equip: ["ladder"], v: "ladder-row",
    how: ["Hold a rung at chest height with both hands; feet close to the wall.",
      "Lean back until your arms are straight — body in one straight line, heels down.",
      "Pull your chest up to the rung, then lower slowly.",
      "Keep a firm grip the whole time."],
    tips: ["Feet closer to the wall = easier, further away = harder", "Only on a ladder that's firmly fixed to the wall"], goal: "3 × 12" });
  E("db-row", "row", 4, "One-arm row with the 8 lb weight", "reps", 3, 12, { side: true, equip: ["ladder", "weights"], v: "db-row",
    how: ["Stand side-on to the ladder, one hand on a rung at hip height, feet staggered.",
      "Hinge forward a little with a flat back, the weight hanging in the other hand.",
      "Pull the weight up to your hip, elbow close to your side.",
      "Lower slowly. Switch sides after all the reps."],
    tips: ["Don't twist — your chest stays facing the floor/ladder"], goal: "3 × 15 per arm" });
  E("ladder-row-lean", "row", 5, "Ladder row, deeper lean", "reps", 3, 10, { equip: ["ladder"], v: "ladder-row",
    how: ["Hold a rung at chest height.", "Walk your feet further forward so you lean back more.", "Pull your chest to the rung and lower slowly."],
    tips: ["Body straight like a plank"], goal: "3 × 12 — you've mastered this path." });

  /* ---------- Arms overhead ---------- */
  E("ladder-hand-walk", "press", 1, "Hand walk up the ladder", "reps", 2, 5, { side: true, equip: ["ladder"], flags: ["overhead"], v: "ladder-hand-walk",
    how: ["Stand facing the ladder, a little less than an arm's length away.",
      "Walk one hand up the rungs, as high as is comfortable.",
      "Hold 2 seconds, then walk it back down.", "Switch arms."],
    tips: ["Stand tall — don't arch your back", "Stop below any pinch in the shoulder"], goal: "2 × 5 per arm, reaching high comfortably" });
  E("one-arm-press-ladder", "press", 2, "One-arm press, other hand on the ladder (8 lb)", "reps", 3, 8, { side: true, equip: ["ladder", "weights"], flags: ["overhead"], v: "one-arm-press-ladder",
    how: ["Stand side-on to the ladder, near hand on a rung at chest height, the 8 lb weight at your other shoulder.",
      "Press it up until your arm is almost straight.",
      "Lower slowly back to your shoulder. Switch sides after all the reps."],
    tips: ["Stand tall — no leaning away from the weight", "Too heavy? Start without the weight"], goal: "3 × 10 per arm" });
  E("standing-press", "press", 3, "Standing press, both arms (8 lb each)", "reps", 3, 10, { equip: ["weights"], flags: ["overhead"], v: "standing-press",
    how: ["Stand tall, feet hip-width, a weight at each shoulder.", "Squeeze your buttocks and press both up.", "Lower slowly."],
    tips: ["Your back stays straight — no arching"], goal: "3 × 12" });
  E("press-slow", "press", 4, "Standing press with a slow lowering", "reps", 3, 10, { equip: ["weights"], flags: ["overhead"], v: "standing-press",
    how: ["A weight at each shoulder, standing tall.", "Press up.", "Take 3 slow seconds to lower: 1… 2… 3."],
    goal: "3 × 12" });
  E("vest-press", "press", 5, "Standing press with the weight vest", "reps", 3, 10, { equip: ["weights", "vest"], flags: ["overhead"], v: "standing-press",
    how: ["Wear the vest.", "Press both weights up from your shoulders.", "Lower slowly."],
    tips: ["Skip the vest if your back hurts"], goal: "3 × 12 — you've mastered this path." });
  ["seated-press-one|Seated one-arm press (8 lb)", "seated-press|Seated press, both arms (8 lb each)"].forEach(x => {
    const [id, name] = x.split("|"); E(id, "press", 0, name, "reps", 3, 8, { retired: true, flags: ["overhead"], v: id, how: ["Replaced by the standing presses."] }); });

  /* ---------- Core ---------- */
  E("heel-slide", "core", 1, "Heel slides", "reps", 2, 8, { side: true, equip: ["mat"], flags: ["floor"], v: "heel-slide",
    how: ["Lie on your back, knees bent, feet flat.",
      "Gently draw your lower tummy in, as if zipping up tight trousers. Keep your back still.",
      "Slide one heel out until the leg is straight, then slide it back.",
      "Alternate legs; breathe out as you slide."],
    tips: ["Your back shouldn't arch or move"], goal: "2 × 10 per leg, back perfectly still" });
  E("bird-dog", "core", 2, "Bird dog", "reps", 2, 6, { side: true, equip: ["mat"], flags: ["floor", "kneel"], alt: "standing-bird-dog", v: "bird-dog",
    how: ["On hands and knees on the mat: hands under shoulders, knees under hips.",
      "Reach one arm forward and the opposite leg back, level with your body.",
      "Hold 2 seconds, back flat, then return.", "Alternate sides."],
    tips: ["Imagine a cup of tea on your lower back — don't spill it", "Fold the mat under your knees if they're sore"], goal: "3 × 8 per side" });
  E("standing-bird-dog", "core", 2, "Standing bird dog at the ladder", "reps", 2, 6, { side: true, equip: ["ladder"], altOnly: true, v: "standing-bird-dog",
    how: ["Hold a rung at waist height with one hand.",
      "Reach the other arm up and forward while the opposite leg reaches back, toes just off the floor.",
      "Hold 2 seconds, standing tall, then return.", "Switch sides."],
    tips: ["Don't lean — stay tall"], goal: "3 × 8 per side" });
  E("pallof-press", "core", 3, "Band press-out (Pallof press)", "reps", 3, 8, { side: true, equip: ["ladder", "band"], v: "pallof-press", setup: bandSetup,
    how: ["Stand side-on to the ladder, holding the band at your chest with both hands; step away until it's taut.",
      "Press your hands straight out in front of you — don't let the band turn you toward the ladder.",
      "Hold 2 seconds, then bring your hands back to your chest.",
      "Do all the reps, then turn around for the other side."],
    tips: ["Feet hip-width, knees soft", "Step further away for more challenge"], goal: "3 × 10 per side" });
  E("dead-bug", "core", 4, "Dead bug", "reps", 3, 6, { side: true, equip: ["mat"], flags: ["floor"], v: "dead-bug",
    how: ["Lie on your back, arms pointing at the ceiling.",
      "Lift your knees one at a time so they're bent at 90° above your hips.",
      "Slowly lower one arm behind you and the opposite heel toward the floor, keeping your back flat.",
      "Return and switch sides."],
    tips: ["Too hard? Move only the legs: tap one heel down at a time"], goal: "3 × 8 per side" });
  E("incline-plank", "core", 5, "Plank on a rung", "hold", 3, 20, { equip: ["ladder"], v: "incline-plank",
    how: ["Hands on a rung at waist height.", "Walk your feet back so your body is a straight line.", "Hold, breathing steadily."],
    tips: ["Lower rung = harder", "Don't hold your breath"], goal: "3 × 30 seconds" });
  E("side-plank-knees", "core", 6, "Side plank on your knees", "hold", 3, 15, { side: true, equip: ["mat"], flags: ["floor", "kneel"], v: "side-plank-knees",
    how: ["Lie on your side, elbow under your shoulder, knees bent behind you.",
      "Lift your hips so your body is straight from knees to head.",
      "Hold, then switch sides."],
    tips: ["Top hand on your hip or on the floor for help"], goal: "3 × 25 seconds per side" });
  E("plank", "core", 7, "Forearm plank", "hold", 3, 20, { equip: ["mat"], flags: ["floor"], v: "plank",
    how: ["Forearms on the mat, elbows under shoulders.", "Step your feet back so you're straight from head to heels.", "Hold, breathing steadily."],
    tips: ["Drop to your knees if your back sags"], goal: "3 × 30 seconds — you've mastered this path." });

  /* ---------- Carries ---------- */
  E("farmer-carry", "carry", 1, "Farmer carry (two 8 lb)", "hold", 3, 30, { equip: ["weights"], v: "farmer-carry", verb: "walk",
    how: ["Clear a path (no rugs or clutter).",
      "Bend at the knees and hips to pick up a weight in each hand.",
      "Stand tall — shoulders back and down — and walk slowly around the room.",
      "Set the weights down the same way you picked them up."],
    tips: ["Small, steady steps", "Grip firmly"], goal: "3 × 45 seconds" });
  E("suitcase-carry", "carry", 2, "Suitcase carry (one 8 lb)", "hold", 3, 30, { side: true, equip: ["weights"], v: "suitcase-carry", verb: "walk",
    how: ["Hold one weight in one hand at your side.", "Walk slowly, staying perfectly upright — don't lean away from the weight.", "Switch hands."],
    tips: ["Feel your side muscles keep you straight"], goal: "3 × 45 seconds per side" });
  E("vest-farmer-carry", "carry", 3, "Farmer carry with the weight vest", "hold", 3, 45, { equip: ["weights", "vest"], v: "farmer-carry", verb: "walk",
    how: ["Wear the vest and hold a weight in each hand.", "Walk tall and slowly around the room."],
    tips: ["Skip the vest if your back hurts"], goal: "3 × 60 seconds" });
  E("march-carry", "carry", 4, "Marching carry with the weight vest", "hold", 3, 30, { equip: ["weights", "vest"], v: "march-carry", verb: "walk",
    how: ["Vest on, a weight in each hand.", "Walk with slow, high-knee steps, pausing briefly on each leg.", "Stay tall."],
    tips: ["Near the ladder or a wall the first time"], goal: "3 × 45 seconds — you've mastered this path." });

  /* ---------- Balance at the ladder ---------- */
  E("feet-together", "balance", 1, "Feet-together stand", "hold", 2, 30, { equip: ["ladder"], v: "feet-together",
    how: ["Stand facing the ladder, close enough to grab a rung.",
      "Put your feet side by side, touching.",
      "Hold the rung, then lift your hands just above it and stand still.",
      "Look ahead at a fixed spot."],
    tips: ["Grab the rung whenever you need to — that's what it's there for"], goal: "2 × 30 seconds without touching the rung" });
  E("semi-tandem", "balance", 2, "Half-step stand", "hold", 2, 30, { side: true, equip: ["ladder"], v: "semi-tandem",
    how: ["Facing the ladder, place the instep of one foot against the big toe of the other.",
      "Hands hover just above a rung.", "Stand still for the time, then swap feet."],
    goal: "2 × 30 seconds each way without touching the rung" });
  E("tandem", "balance", 3, "Heel-to-toe stand", "hold", 2, 30, { side: true, equip: ["ladder"], v: "tandem",
    how: ["Side-on to the ladder, near hand just above a rung.",
      "Place one foot directly in front of the other, heel touching toes.",
      "Stand tall and still, eyes on a fixed spot.", "Swap which foot is in front."],
    goal: "2 × 30 seconds each way" });
  E("one-leg-fingertips", "balance", 4, "One-leg stand, fingertips on a rung", "hold", 2, 20, { side: true, equip: ["ladder"], v: "one-leg-fingertips",
    how: ["Face the ladder, fingertips resting lightly on a rung.",
      "Lift one foot a few inches off the floor.", "Stand tall and still.", "Switch legs."],
    tips: ["Soft knee on the standing leg"], goal: "2 × 30 seconds per leg" });
  E("one-leg", "balance", 5, "One-leg stand", "hold", 2, 30, { side: true, equip: ["ladder"], flags: ["free"], v: "one-leg",
    how: ["Face the ladder, hands hovering just above a rung.", "Lift one foot and stand still.", "Grab the rung any time you need it.", "Switch legs."],
    goal: "2 × 30 seconds per leg, hands free" });
  E("clock-reach", "balance", 6, "Clock reach", "reps", 2, 5, { side: true, equip: ["ladder"], flags: ["free"], v: "clock-reach",
    how: ["Stand on one leg next to the ladder, the near hand hovering over a rung.",
      "With the other arm, reach slowly to 12 o'clock, then 3, then 6 — like the hands of a clock.",
      "Come back to the middle each time.", "Switch legs."],
    tips: ["Small, slow reaches first"], goal: "2 × 5 clocks per leg" });
  E("one-leg-head-turns", "balance", 7, "One-leg stand with head turns", "hold", 2, 20, { side: true, equip: ["ladder"], flags: ["free"], v: "one-leg-head-turns",
    how: ["Stand on one leg, hands hovering over a rung.", "Slowly turn your head to look left, then right, then up and down.", "Switch legs."],
    tips: ["Turn slowly — fast turns can make you dizzy"], goal: "2 × 30 seconds per leg — you've mastered this path." });
  E("tandem-walk", "balance", 0, "Heel-to-toe walk", "reps", 2, 10, { unit: "steps", equip: [], v: "tandem-walk", extra: true,
    how: ["Walk along a wall or kitchen counter, one hand near it.",
      "Put each heel right in front of the other foot's toes.",
      "Eyes ahead, slow steps."],
    goal: "10 steps without touching the wall" });

  /* ---------- Slackboard (one foot on the line, ladder as a handrail) ---------- */
  const slackSetup = "Set the slackboard alongside the ladder, close enough to hold a rung at chest height. Clear floor around it; barefoot or thin-soled shoes.";
  E("slack-weight-shift", "slack", 1, "Slackboard weight shifts", "reps", 2, 10, { side: true, equip: ["slack", "ladder"], v: "slack-basics", setup: slackSetup,
    how: ["Hold a rung with both hands.",
      "Put one foot on the middle of the line, the other on the floor beside the board.",
      "Slowly shift your weight onto the line foot until it carries most of your weight, then back.",
      "Switch feet."],
    tips: ["Let the line wobble — that's the point", "Someone at home the first few times"], goal: "2 × 10 per foot, calmly" });
  E("slack-two-feet-2h", "slack", 2, "Both feet on the line, two hands on the ladder", "hold", 3, 20, { equip: ["slack", "ladder"], v: "slack-basics", setup: slackSetup,
    how: ["Hold a rung with both hands.",
      "Step one foot onto the middle of the line, then put the other foot on the line in front of it, heel to toe.",
      "Knees soft, eyes on a spot ahead. Breathe.",
      "Step off to the floor beside the board."],
    tips: ["Soft knees, relaxed ankles — small wobbles are normal", "Swap which foot is in front each set"], goal: "3 × 30 seconds, calmly" });
  E("slack-two-feet-1h", "slack", 3, "Both feet on the line, one hand on the ladder", "hold", 3, 30, { equip: ["slack", "ladder"], v: "slack-basics", setup: slackSetup,
    how: ["One hand on a rung, the other arm out to the side.", "Both feet on the line, heel to toe.", "Stand tall and steady."],
    goal: "3 × 30 seconds with a light hand" });
  E("slack-stand-1h", "slack", 4, "One-leg stand on the line, one hand on the ladder", "hold", 3, 15, { side: true, equip: ["slack", "ladder"], v: "slack-basics", setup: slackSetup,
    how: ["One hand on a rung.", "Stand on one foot in the middle of the line and lift the other foot.", "Knee soft, eyes ahead.", "Switch legs."],
    goal: "3 × 20 seconds per leg" });
  E("slack-fingertips", "slack", 5, "One-leg stand on the line, fingertips only", "hold", 3, 20, { side: true, equip: ["slack", "ladder"], v: "slack-basics", setup: slackSetup,
    how: ["Fingertips resting on a rung.", "Stand on one leg on the line.", "Switch legs."],
    goal: "3 × 30 seconds per leg" });
  E("slack-knee-bends", "slack", 6, "Mini knee bends on the line", "reps", 2, 8, { equip: ["slack", "ladder"], v: "slack-knee-bends", setup: slackSetup,
    how: ["One hand on a rung, both feet on the line, heel to toe.", "Bend both knees a little, then straighten.", "Keep your chest up and your eyes ahead."],
    tips: ["Tiny bends are plenty"], goal: "3 × 10, smooth and steady" });
  E("slack-hands-free", "slack", 7, "One-leg stand on the line, hands free", "hold", 3, 20, { side: true, equip: ["slack", "ladder"], flags: ["free"], v: "slack-basics", setup: slackSetup,
    how: ["Hands hovering near the rung.", "Stand on one leg on the line, arms helping you balance.", "Grab the rung any time."],
    goal: "3 × 30 seconds per leg — you've mastered this path." });

  /* ---------- Treadmill walking (target = minutes; never under 20) ---------- */
  const tm = "Clip the safety key to your clothes. Start the belt slowly while standing on the side rails, then step on. Hold the rails lightly for balance only.";
  E("walk-20", "walk", 1, "20-minute brisk walk", "walk", 1, 20, { equip: ["treadmill"], v: "treadmill-safety", setup: tm,
    how: ["3 minutes easy.", "Brisk walk — you can talk, but not sing.", "3 minutes easy to finish, then stop the belt fully before stepping off."],
    tips: ["Look ahead, not at your feet"], goal: "20 minutes brisk feels comfortable" });
  E("walk-25-int", "walk", 2, "25-minute walk with brisk spells", "walk", 1, 25, { equip: ["treadmill"], v: "treadmill-intervals", setup: tm,
    how: ["5 minutes easy.", "Then 4 rounds: 3 minutes fast, 1 minute easy.", "Walk easy to finish."],
    tips: ["Fast = a little puffed but still able to talk"], goal: "25 minutes, fast spells feel good" });
  E("walk-30", "walk", 3, "30-minute brisk walk", "walk", 1, 30, { equip: ["treadmill"], v: "treadmill-intervals", setup: tm,
    how: ["5 minutes easy.", "20 minutes brisk.", "5 minutes easy."], goal: "30 minutes brisk feels comfortable" });
  E("walk-30-incline", "walk", 4, "30-minute walk with a gentle hill", "walk", 1, 30, { equip: ["treadmill"], v: "treadmill-intervals", setup: tm,
    how: ["5 minutes easy, flat.", "Raise the incline to 3–5% and walk briskly.", "Lower the incline and walk easy for the last 5 minutes."],
    tips: ["Don't hang on to the rails on a hill — slow down instead"], goal: "30 minutes with incline feels comfortable" });
  E("walk-vest", "walk", 5, "Walk with the weight vest", "walk", 1, 25, { equip: ["treadmill", "vest"], v: "vest-walk", setup: tm,
    how: ["Put the vest on, snug and even.", "5 minutes easy, then brisk.", "Add 5 minutes a week, up to 35."],
    tips: ["Back sore? Take the vest off and tell your doctor", "Not for the slackboard or balance work"], goal: "35 minutes with the vest" });
  E("walk-vest-incline", "walk", 6, "Vest walk with hills", "walk", 1, 30, { equip: ["treadmill", "vest"], v: "vest-walk", setup: tm,
    how: ["Vest on. 5 minutes easy.", "4 rounds: 3 minutes at 3–5% incline, 2 minutes flat.", "Easy to finish."],
    goal: "30 minutes with hills feels comfortable" });
  E("walk-40-hills", "walk", 7, "40-minute walk with hills", "walk", 1, 40, { equip: ["treadmill"], v: "treadmill-intervals", setup: tm,
    how: ["5 minutes easy.", "Alternate 4 minutes at 4–6% incline with 2 minutes flat, brisk.", "5 minutes easy to finish."],
    goal: "Keep it up — you've mastered this path. Add the vest on some days." });
  E("walk-warmup", null, 0, "Treadmill walk", "walk", 1, 20, { equip: ["treadmill"], v: "treadmill-safety", setup: tm,
    how: ["5 minutes easy to warm up.", "Then brisk — you can talk, but not sing.", "Slow down for the last 2 minutes."],
    tips: ["This is your warm-up and your heart workout for the day"] });
  ["walk-10|10-minute easy walk|10", "walk-15|15-minute walk|15"].forEach(x => {
    const [id, name, m] = x.split("|"); E(id, "walk", 0, name, "walk", 1, +m, { retired: true, equip: ["treadmill"], v: "treadmill-safety", how: ["Replaced by walks of 20 minutes or more."] }); });

  E("walk-outside", null, 0, "Walk outside", "walk", 1, 20, {
    how: ["Pick a safe, even route and wear supportive shoes.", "Start easy for a few minutes, then walk briskly — you can talk, but not sing.", "Slow down for the last few minutes."],
    tips: ["Any walking counts toward your 150 minutes a week"] });

  /* ---------- Down to the floor & up ---------- */
  E("floor-kneel-ladder", "floor", 1, "Kneel down and up, holding the ladder", "reps", 1, 3, { equip: ["ladder", "mat"], flags: ["floor", "kneel"], v: "floor-kneel",
    how: ["Mat (folded double) in front of the ladder.",
      "Holding a rung, step one foot back and lower that knee onto the mat, then the other knee.",
      "To get up: hold the rung, bring one foot forward flat on the floor, and push up through that leg and your arms."],
    tips: ["Slow and steady", "Someone at home the first few times"], goal: "3 times, smoothly" });
  E("floor-sit-ladder", "floor", 2, "Down to sitting and up, holding the ladder", "reps", 1, 2, { equip: ["ladder", "mat"], flags: ["floor"], v: "floor-kneel",
    how: ["Holding the ladder, kneel down onto the mat.",
      "Put a hand on the mat and swing your hips to one side to sit down.",
      "To get up: roll onto hands and knees, hold a rung, bring one foot forward and push up."],
    tips: ["Getting down is half the skill — take your time"], goal: "2 times, smoothly" });
  E("floor-sit-one-hand", "floor", 3, "Down and up with one hand on the ladder", "reps", 1, 2, { equip: ["ladder", "mat"], flags: ["floor"], v: "floor-kneel",
    how: ["Same route, using the ladder with one hand only."], goal: "2 times, smoothly" });
  E("floor-sit-free", "floor", 4, "Down and up without the ladder", "reps", 1, 2, { equip: ["mat"], flags: ["floor", "free"], v: "floor-free",
    how: ["Next to the ladder, but without holding it.", "Kneel, sit, then come back up through hands and knees and one foot forward."],
    goal: "Keep practising once a week — you've mastered this path." });

  /* ---------- Extras (one level, added on longer days) ---------- */
  function X(id, name, type, sets, target, o) { E(id, null, 0, name, type, sets, target, Object.assign({ extra: true }, o)); }
  X("side-leg-raise", "Side leg raise holding the ladder", "reps", 2, 10, { side: true, equip: ["ladder"], v: "side-leg-raise", zone: "lower",
    how: ["Stand side-on to the ladder, hand on a rung.", "Lift the outside leg out to the side, toes pointing forward.", "Lower slowly. Switch sides."],
    tips: ["Stay tall — don't lean"] });
  X("back-leg-raise", "Back leg raise holding the ladder", "reps", 2, 10, { side: true, equip: ["ladder"], v: "back-leg-raise", zone: "lower",
    how: ["Face the ladder, hands on a rung.", "Squeeze your buttock and lift one straight leg back a few inches.", "Lower slowly. Switch legs."],
    tips: ["Don't arch your back"] });
  X("clamshell", "Clamshell", "reps", 2, 10, { side: true, equip: ["mat"], flags: ["floor"], v: "clamshell", zone: "lower",
    how: ["Lie on your side, knees bent, feet together.", "Keeping your feet touching, lift the top knee.", "Lower slowly. Switch sides."],
    tips: ["Don't let your hips roll back"] });
  X("band-pull-apart", "Band pull-apart", "reps", 2, 12, { equip: ["band"], v: "band-pull-apart", zone: "upper",
    how: ["Hold the band in front of you at chest height, hands shoulder-width.", "Pull your hands apart, squeezing your shoulder blades.", "Return slowly."],
    tips: ["Shoulders down", "Hands wider = easier"] });
  X("face-pull", "Band face pull", "reps", 2, 12, { equip: ["ladder", "band"], v: "face-pull", zone: "upper",
    setup: "Loop the band around a rung at head height and check it holds.",
    how: ["Hold the band ends, step back until taut.", "Pull toward your face, elbows high, hands finishing beside your ears.", "Return slowly."],
    tips: ["Great for posture"] });
  X("band-pulldown", "Band pulldown, kneeling at the ladder", "reps", 2, 12, { equip: ["ladder", "band", "mat"], flags: ["overhead", "kneel"], v: "band-pulldown", zone: "upper",
    setup: "Loop the band around a high rung and check it holds. Kneel on the folded mat facing the ladder.",
    how: ["Arms up, holding the band.", "Pull your elbows down to your sides, chest proud.", "Let your arms go up slowly."] });
  X("biceps-curl", "Biceps curl (8 lb)", "reps", 2, 10, { equip: ["weights"], v: "biceps-curl", zone: "upper",
    how: ["Stand tall, a weight in each hand, palms forward.", "Bend your elbows to bring the weights up.", "Lower slowly."],
    tips: ["Elbows stay at your sides", "Too heavy? One arm at a time"] });
  X("triceps-pushdown", "Band triceps pushdown", "reps", 2, 12, { equip: ["ladder", "band"], v: "triceps-pushdown", zone: "upper",
    setup: "Loop the band around a rung at head height and check it holds.",
    how: ["Face the ladder, holding the band, elbows bent at your sides.", "Straighten your arms down.", "Return slowly."] });
  X("band-chest-press", "Band chest press", "reps", 2, 12, { equip: ["ladder", "band"], v: "band-chest-press", zone: "upper",
    setup: "Loop the band around a rung at chest height and check it holds.",
    how: ["Stand facing away from the ladder, band ends in your hands at chest height.", "Step forward until it's taut.", "Press your hands straight forward, then return slowly."] });
  X("prone-lift", "Lying back lift", "reps", 2, 8, { equip: ["mat"], flags: ["floor"], v: "prone-lift", zone: "upper",
    how: ["Lie face down, a small towel under your forehead, arms by your sides.", "Gently lift your head and chest an inch or two, looking at the floor.", "Hold 2 seconds, lower."],
    tips: ["Small lift — this strengthens the muscles that keep you upright", "A pillow under your belly makes it gentler", "Good for the bones of the spine"] });

  /* ---------- Warm-up and cool-down lists ---------- */
  const WARM = [
    { id: "w-treadmill", name: "Easy treadmill walk", dose: "5 min", equip: ["treadmill"], v: "treadmill-safety", how: "Slow and easy, building up gently. Safety key clipped on." },
    { id: "w-march", name: "March in place holding the ladder", dose: "2 min", equip: ["ladder"], v: "w-march", how: "Knees up, arms moving — warm without impact." },
    { id: "w-arm-circles", name: "Arm circles", dose: "30 s each way", tag: "upper", v: "w-arm-circles", how: "Small circles first, then bigger, forward and back." },
    { id: "w-shoulder-rolls", name: "Shoulder rolls", dose: "10 each way", tag: "upper", v: "w-shoulder-rolls", how: "Slow, big circles with your shoulders." },
    { id: "w-ladder-reach", name: "Reach up the ladder", dose: "5 per arm", tag: "upper", equip: ["ladder"], flags: ["overhead"], v: "ladder-hand-walk", how: "Walk your hand up the rungs as high as is comfortable, then back down." },
    { id: "w-hip-circles", name: "Hip circles holding the ladder", dose: "5 each way", tag: "lower", equip: ["ladder"], v: "w-hip-circles", how: "Hands on a rung, draw slow circles with your hips." },
    { id: "w-leg-swings", name: "Leg swings holding the ladder", dose: "10 per leg", tag: "lower", equip: ["ladder"], v: "w-leg-swings", how: "Side-on to the ladder, swing one leg gently forward and back. Small swings first." },
    { id: "w-ankle-circles", name: "Ankle circles", dose: "10 each way per foot", tag: "lower", equip: ["ladder"], v: "w-ankle-circles", how: "Hold a rung, lift one foot slightly and circle the ankle." },
    { id: "w-mini-squats", name: "Mini squats holding the ladder", dose: "10", tag: "lower", equip: ["ladder"], v: "w-mini-squats", how: "Small knee bends, hands on a rung." },
    { id: "w-heel-toe", name: "Heel and toe rocks", dose: "10", tag: "lower", equip: ["ladder"], v: "w-heel-toe", how: "Hold a rung, rock up onto your toes, then back onto your heels (toes up)." },
    { id: "w-side-steps", name: "Side steps along the ladder", dose: "10 each way", tag: "lower", equip: ["ladder"], v: "w-side-steps", how: "Hands on a rung, step sideways the width of the ladder and back." }
  ];
  const COOL = [
    { id: "c-calf", name: "Calf stretch at the ladder", dose: "30 s per leg", equip: ["ladder"], v: "c-calf", how: "Hands on a rung, one foot back, heel down, back knee straight. Lean in gently." },
    { id: "c-hamstring", name: "Hamstring stretch, heel on the bottom rung", dose: "30 s per leg", equip: ["ladder"], v: "c-hamstring", how: "Heel on the bottom rung, leg straight, hold a rung. Hinge forward from the hips with a flat back until you feel the back of the thigh." },
    { id: "c-hip-flexor", name: "Hip flexor stretch holding the ladder", dose: "30 s per side", equip: ["ladder"], v: "c-hip-flexor", how: "Split stance, holding a rung. Tuck your tailbone under and shift forward until the front of the back hip stretches." },
    { id: "c-chest", name: "Chest stretch at the ladder", dose: "30 s per side", equip: ["ladder"], v: "c-chest", how: "One hand on a rung at shoulder height. Turn your whole body (feet too) slowly away until the chest stretches." },
    { id: "c-shoulder-opener", name: "Shoulder opener at the ladder", dose: "30 s", equip: ["ladder"], v: "c-shoulder-opener", how: "Hands on a rung at hip height, walk back and hinge at the hips, back flat, letting your chest sink gently." },
    { id: "c-quad", name: "Thigh stretch holding the ladder", dose: "30 s per leg", equip: ["ladder"], flags: ["kneebend"], v: "c-quad", how: "Hold a rung. Bend one knee and hold your ankle (or loop the band round it). Knees together, stand tall." },
    { id: "c-side-reach", name: "Side reach holding the ladder", dose: "20 s per side", equip: ["ladder"], v: "c-side-reach", how: "Hold a rung with one hand, reach the other arm up and over, leaning gently away." },
    { id: "c-neck", name: "Gentle neck stretch", dose: "20 s per side", v: "c-neck", how: "Sitting or standing tall, tip one ear toward your shoulder. No pulling." },
    { id: "c-sphinx", name: "Sphinx", dose: "30 s", mat: true, equip: ["mat"], flags: ["floor"], v: "c-sphinx", how: "Lie face down, propped on your forearms, shoulders down. Breathe." },
    { id: "c-lying-hamstring", name: "Lying hamstring stretch with the band", dose: "30 s per leg", mat: true, equip: ["mat", "band"], flags: ["floor"], v: "c-lying-hamstring", how: "On your back, loop the band round one foot and raise the leg until the back of the thigh stretches." },
    { id: "c-knees-to-chest", name: "Knees to chest", dose: "30 s", mat: true, equip: ["mat"], flags: ["floor", "flex", "hipflex"], v: "c-knees-to-chest", how: "On your back, hug your knees gently toward your chest." },
    { id: "c-figure4", name: "Figure-4 hip stretch", dose: "30 s per side", mat: true, equip: ["mat"], flags: ["floor", "hipflex"], v: "c-figure4", how: "On your back, cross one ankle over the other knee and draw the legs gently toward you." },
    { id: "c-child", name: "Child's pose", dose: "30 s", mat: true, equip: ["mat"], flags: ["floor", "flex", "kneel", "hipflex"], v: "c-child", how: "Knees wide, sit back toward your heels, arms long in front." },
    { id: "c-cat-cow", name: "Cat–cow", dose: "8 slow reps", mat: true, equip: ["mat"], flags: ["floor", "flex", "kneel"], v: "c-cat-cow", how: "On hands and knees, gently round then arch your back." },
    { id: "c-open-book", name: "Open book", dose: "5 per side", mat: true, equip: ["mat"], flags: ["floor", "twist"], v: "c-open-book", how: "Lie on your side, knees bent, arms out in front. Open the top arm across to the other side, following it with your eyes." },
    { id: "c-breathing", name: "Belly breathing", dose: "1 min", mat: true, equip: ["mat"], flags: ["floor"], v: "c-breathing", how: "On your back, knees bent, a hand on your belly. Breathe in for 4, out for 6." }
  ];

  window.SS_DATA = { PATHS, EX, WARM, COOL };
})();
