function session(day, title, warmup, strength, name, minutes, description, scaling) {
  return {
    day, title, type: "Strength + cardio", warmup, strength,
    wod: { name, type: "Conditioning", timeCap: minutes, description, scaling },
  };
}

export const hybridWeeks = [
  {
    week: 1, phase: "Find your working pace", days: [
      session(1, "Back squats & steady miles", "Jog easily for 4 min, do 8 bodyweight squats, then practice 5 squats with the empty bar.",
        "Back squat from the rack · 4 × 6. Choose a load that leaves 2–3 good reps in reserve. Count the 45 lb bar in your log.\nStanding calf raise holding one dumbbell · 2 × 12 per side.\nRest 2 min between squat sets and 60 seconds between calf sets.",
        "Conversational run", 21, "Jog very easily for 3 min, run at a pace where you can speak in sentences for 15 min, then ease off for 3 min.",
        "Use a 20 lb goblet squat if the bar is too heavy. For the middle block, alternate 2 min jogging and 1 min walking five times."),
      session(3, "Floor press, row & change pace", "Walk or jog for 4 min, then do 6 push-ups from the floor or knees.",
        "Single-arm dumbbell floor press · 4 × 8 per side.\nRack-supported one-arm row · 3 × 10 per side. Choose 20, 25 or 30 lb separately for each lift, leaving 2 good reps in reserve.\nRest 75–90 seconds after working both sides.",
        "One-minute pickups", 18, "Complete 9 cycles of 1 min running briskly and 1 min moving easily. Walk or jog the easy minutes. Choose a brisk pace you can repeat on the last cycle.",
        "Use knee push-ups for the press if 20 lb is too heavy. For each cycle, run for 45 seconds and walk for 75 seconds."),
      session(5, "Barbell hinges & rolling terrain", "Walk or jog for 5 min, then do 8 unloaded hinges and a light practice set.",
        "Barbell Romanian deadlift · 3 × 9, leaving 3 reps in reserve. Start from the rack and lower only as far as you can control.\nDead bug with the 14 lb medicine ball held above your chest · 2 × 6 heel taps per side.\nRest 90 seconds between sets.",
        "Rolling route", 22, "Jog easily for 5 min, run a rolling route at conversational effort for 12 min, then jog or walk easily for 5 min. Shorten your stride uphill. A flat route works too.",
        "Hinge with one dumbbell, do unloaded heel taps and walk any hills."),
    ],
  },
  {
    week: 2, phase: "Build endurance", days: [
      session(1, "Loaded split squats & steady distance", "Jog easily for 5 min and practice 5 split squats per side.",
        "Split squat holding one dumbbell at your chest · 3 × 10 per side. Choose a load that leaves 2 good reps.\nSingle-leg glute bridge · 2 × 10 per side.\nRest 90 seconds after each pair of sides.",
        "Out-and-back run", 26, "Run at conversational effort for 13 min, turn around, and aim for the same effort coming back. Use the first and last 2 min to ease in and out.",
        "Use bodyweight split squats with a hand on the rack. Alternate 3 min jogging and 1 min walking as needed, turning at 13 min."),
      session(3, "Overhead press, pull & longer intervals", "Jog for 4 min, circle your shoulders, then do 6 easy push-ups.",
        "Standing single-arm dumbbell press · 4 × 6 per side.\nStrict pull-up · 3 sets of 2–5, stopping before your reps slow sharply. If singles are hard, do rack-supported dumbbell rows for 3 × 10 per side.\nRest 90–120 seconds between sets.",
        "Two-minute pickups", 21, "Complete 7 cycles of 2 min at a brisk, repeatable run and 1 min easy jogging or walking. Keep the opening cycle controlled.",
        "Swap the overhead press for knee push-ups if needed. Use 90 seconds jogging and 90 seconds walking per cycle."),
      session(5, "Deadlifts, carries & an easy run", "Jog for 5 min, practice 8 hip hinges and work up through light deadlift sets.",
        "Barbell deadlift · 4 × 5, leaving 2–3 reps in reserve. Reset between reps and rest 2 min between sets.\nSuitcase carry · 3 × 30 seconds per side with one 20, 25 or 30 lb dumbbell. Rest 60 seconds between pairs.",
        "Continuous easy effort", 28, "Run at a relaxed pace for 23 min, then ease down to a jog or walk for 5 min. Keep this easier than the interval day.",
        "Use a dumbbell Romanian deadlift. Mix walking into the first 20 min, or shorten that block to 15 min."),
    ],
  },
  {
    week: 3, phase: "Steady volume", days: [
      session(1, "Reverse lunges & steady miles", "Jog for 5 min and practice 6 unloaded reverse lunges per side.",
        "Reverse lunge with one dumbbell at your chest · 3 × 10 per side. If week 2 split squats felt easy, try the next dumbbell size or lower for 3 seconds at the same load.\nSingle-leg calf raise · 3 × 10 per side, using the rack for balance.\nRest 90 seconds between sets.",
        "Steady middle", 28, "Jog easily for 4 min, settle into a steady conversational run for 20 min, then ease off for 4 min.",
        "Use supported split squats. During the middle block, alternate 3 min jogging with 1 min walking five times."),
      session(3, "Floor press & three-minute pickups", "Jog for 4 min, then do 6 easy push-ups and 8 unloaded rowing motions.",
        "Single-arm dumbbell floor press · 4 × 9 per side at your week 1 load.\nRack-supported dumbbell row · 3 × 10 per side, pausing at the top of each rep.\nRest 90 seconds after working both sides.",
        "Three-minute pickups", 25, "Complete 5 cycles of 3 min brisk running and 2 min easy jogging or walking. Pick a pace you could hold for one more cycle.",
        "Repeat the week 1 press reps. Run for 2 min and recover for 3 min each cycle."),
      session(5, "Hinges, carries & a landmark run", "Jog for 5 min, practice 8 hinges and do a light practice set with the bar.",
        "Barbell Romanian deadlift · 3 × 9. If every week 1 set felt controlled with 3 reps left, add the smallest matched pair of plates you own. Otherwise repeat the load.\nSuitcase carry · 3 × 35 seconds per side at your week 2 load. Rest 90 seconds between sets.",
        "Landmark run", 30, "Run out for 15 min at conversational effort, note your turnaround landmark, then head back for 15 min at the same effort. Log the landmark, effort and any walk breaks for week 5.",
        "Use the week 1 hinge load or one dumbbell. Use 3 min jogging and 1 min walking throughout, or turn at 10 min for a 20-minute outing."),
    ],
  },
  {
    week: 4, phase: "Lighter week", days: [
      session(1, "Light squats & an easy loop", "Walk or jog for 4 min and do 6 bodyweight squats.",
        "Back squat from the rack · 2 × 6 at a lighter load than week 1. Leave at least 4 good reps in reserve.\nGlute bridge · 2 × 10 at bodyweight.\nRest 90 seconds between sets.",
        "Easy loop", 18, "Walk for 3 min, jog gently for 12 min, then walk for 3 min. Stay on an easy route.",
        "Squat with the 14 lb ball at your chest or use bodyweight. Walk the middle block if your legs feel heavy."),
      session(3, "Upper-body control & gentle pickups", "Walk or jog for 4 min and do 8 shoulder circles each way.",
        "Single-arm dumbbell floor press · 2 × 8 per side.\nRack-supported dumbbell row · 2 × 8 per side. Use an easy load for both exercises and rest 90 seconds between sets.",
        "Gentle pace changes", 16, "Complete 4 cycles of 2 min relaxed jogging and 2 min brisk walking. Finish feeling like you could do another cycle.",
        "Use 6 reps per set or knee push-ups for pressing. Keep all 16 min at a comfortable walking pace."),
      session(5, "Balance & a relaxed out-and-back", "Walk for 4 min and practice 6 unloaded hinges.",
        "Supported single-leg hinge · 2 × 6 per side. Hold the rack with one hand; add a 20 lb dumbbell only if you can keep your hips level.\nDead bug · 2 × 6 per side at bodyweight.\nRest 60 seconds between sets.",
        "Relaxed out-and-back", 20, "Jog or walk easily for 10 min, turn around and return at the same effort for 10 min.",
        "Use a two-foot hinge and turn at 7 min for a 14-minute outing."),
    ],
  },
  {
    week: 5, phase: "Build and compare", days: [
      session(1, "Back squats & a sustained finish", "Jog for 5 min, do 8 air squats, then build to your working weight with light sets.",
        "Back squat · 4 × 6. If week 1 left at least 3 good reps per set, add your smallest matched pair of plates; otherwise repeat the load.\nSingle-leg calf raise holding one dumbbell · 2 × 12 per side.\nRest 2 min between squat sets and 60 seconds between calf sets.",
        "Sustained run", 30, "Jog easily for 5 min, run steadily for 20 min at a pace where you can still speak in sentences, then ease off for 5 min.",
        "Repeat the week 1 goblet squat option. Shorten the middle run to 10 min or add walk breaks."),
      session(3, "Rows, presses & four-minute pickups", "Jog for 4 min and practice 6 easy push-ups.",
        "Rack-supported dumbbell row · 3 × 10 per side, pausing at the top.\nSingle-arm dumbbell floor press · 4 × 10 per side at your week 3 load if you can leave 2 good reps; otherwise repeat 9.\nRest 90 seconds after working both sides.",
        "Four-minute pickups", 30, "Complete 5 cycles of 4 min steady running and 2 min easy jogging or walking. Start slightly slower than the week 3 pickups so the final cycle is repeatable.",
        "Repeat the week 3 interval lengths for 25 min, and use an easier dumbbell or knee push-ups for pressing."),
      session(5, "Carries & a route comparison", "Jog for 5 min, practice 8 hinges and do a light practice set with the bar.",
        "Barbell Romanian deadlift · 3 × 9 at your week 3 load.\nSuitcase carry · 3 × 35 seconds per side with the same dumbbell as week 3. Rest 90 seconds between sets so your run starts under similar conditions.",
        "Landmark run revisited", 30, "Repeat the week 3 route. Run out for 15 min and back for 15 min at the same conversational effort. Compare your landmark and how you felt.",
        "Repeat the same run/walk pattern or 10-minute turnaround you logged in week 3. If your earlier benchmark was a walk, repeat it as a walk for comparison."),
    ],
  },
];
