function session(day, title, warmup, strength, name, minutes, description, scaling) {
  return {
    day, title, type: "Strength + cardio", warmup, strength,
    wod: { name, type: "Conditioning", timeCap: minutes, description, scaling },
  };
}

export const hybridWeeks = [
  {
    week: 1, phase: "Find your rhythm", days: [
      session(1, "Squats & steady miles", "Walk for 5 min, then do 8 bodyweight squats.",
        "Goblet squat · 3 × 8\nStanding calf raise · 2 × 12\nRest 90 seconds between sets.",
        "Conversational walk or jog", 18, "Choose a flat route. Keep a pace where you can speak in sentences for 18 minutes.",
        "Split the walk into two 9-minute blocks with a breather between."),
      session(3, "Press, row & change pace", "March for 4 min, then make 10 slow arm circles in each direction.",
        "Dumbbell floor press · 3 × 8\nSupported one-arm row · 3 × 10 per side\nRest 60–90 seconds between sets.",
        "Walk–jog intervals", 16, "Alternate 1 minute of relaxed jogging with 1 minute of walking. Repeat 8 times.",
        "Alternate brisk and easy walking for the same intervals."),
      session(5, "Hinge & hill walk", "Walk for 5 min and practice 10 unloaded hip hinges.",
        "Dumbbell Romanian deadlift · 3 × 8\nDead bug · 2 × 6 per side\nRest 90 seconds between sets.",
        "Rolling route", 20, "Walk easily for 5 minutes, take a gently rolling route for 10 minutes, then walk easily for 5 minutes.",
        "On flat ground, use a brisker stride for the middle 10 minutes."),
    ],
  },
  {
    week: 2, phase: "Build endurance", days: [
      session(1, "Split squats & steady distance", "Walk for 5 min, then do 6 shallow reverse lunges per side.",
        "Supported split squat · 3 × 8 per side\nGlute bridge · 3 × 10\nRest 90 seconds between sets.",
        "Out and back", 22, "Walk or jog at a conversational pace. Turn around at 11 minutes and aim to finish at the same effort.",
        "Use bodyweight for the split squats and turn around at 8 minutes."),
      session(3, "Upper body & longer intervals", "Walk for 4 min, then do 8 wall push-ups.",
        "Standing dumbbell press · 3 × 8\nSupported one-arm row · 3 × 10 per side\nRest 90 seconds between sets.",
        "Two-minute pickups", 18, "Alternate 2 minutes of comfortable jogging with 1 minute of easy walking for 6 cycles.",
        "Use brisk walking for the pickups, or repeat the 1-minute intervals from last week."),
      session(5, "Carries & a weekend walk", "Walk for 5 min and do 8 unloaded squats.",
        "Dumbbell deadlift · 3 × 8\nSuitcase carry · 3 × 30 seconds per side\nRest 90 seconds between sets.",
        "Continuous easy effort", 25, "Choose a familiar route. Walk or jog for 25 minutes and ease into a walk for the final 3 minutes.",
        "March in place for the carries and shorten the walk to 15 minutes."),
    ],
  },
  {
    week: 3, phase: "Steady volume", days: [
      session(1, "Step-back lunges & steady miles", "Walk 5 min and practice 6 reverse lunges on each side.",
        "Reverse lunge · 3 × 8 per side\nStanding calf raise · 3 × 10\nRest 90 seconds between sets.",
        "Steady middle", 24, "Walk easily for 4 min, hold a conversational walk or jog for 16 min, then ease off for 4 min.",
        "Hold the rack for lunges and do the whole route as a walk."),
      session(3, "Floor press & rolling intervals", "March 4 min, then do 8 wall push-ups.",
        "Dumbbell floor press · 3 × 10\nOne-arm row · 3 × 10 per side\nRest 90 seconds between sets.",
        "Three-minute pickups", 20, "Alternate 3 min of comfortable jogging with 2 min walking. Complete 4 cycles.",
        "Walk briskly on the pickups and slowly between them."),
      session(5, "Hinges, carries & a long walk", "Walk 5 min and practice 8 hip hinges.",
        "Dumbbell Romanian deadlift · 3 × 8\nSuitcase carry · 3 × 35 seconds per side\nRest 90 seconds between sets.",
        "Landmark walk", 26, "Walk for 13 min along a familiar route and return at the same effort. Note your turnaround landmark for week 5.",
        "Turn back after 10 min and note that landmark instead."),
    ],
  },
  {
    week: 4, phase: "Lighter week", days: [
      session(1, "Squat practice & easy walking", "Walk 4 min and do 6 bodyweight squats.",
        "Goblet squat · 2 × 8 light\nGlute bridge · 2 × 10\nRest 90 seconds between sets.",
        "Easy loop", 18, "Walk a flat loop for 18 min at an easy, conversational effort.",
        "Choose a 12-minute loop and use bodyweight squats."),
      session(3, "Upper-body control & gentle pickups", "March 4 min, then do 8 arm circles each way.",
        "Dumbbell floor press · 2 × 8 light\nSupported row · 2 × 8 per side\nRest 90 seconds between sets.",
        "Gentle pace changes", 16, "Complete 4 cycles of 1 min brisk walking and 3 min easy walking.",
        "Keep the same easy pace throughout."),
      session(5, "Balance & a relaxed walk", "Walk 4 min, then do 6 unloaded hinges.",
        "Supported single-leg hinge · 2 × 6 per side\nDead bug · 2 × 6 per side\nRest 60 seconds between sets.",
        "Relaxed out and back", 20, "Walk easily for 10 min, turn around, and follow the same route back.",
        "Use a two-foot hinge and turn around at 7 min."),
    ],
  },
  {
    week: 5, phase: "Build and compare", days: [
      session(1, "Squats & a sustained finish", "Walk 5 min, then do 8 bodyweight squats.",
        "Goblet squat · 3 × 8\nStanding calf raise · 3 × 12\nRest 90 seconds between sets.",
        "Conversational finish", 25, "Walk easily for 5 min, walk briskly or jog comfortably for 15 min, then walk easily for 5 min.",
        "Shorten the middle block to 10 min."),
      session(3, "Rows, presses & four-minute pickups", "March 4 min and do 8 light rows per side.",
        "Supported row · 3 × 10 per side\nDumbbell floor press · 3 × 8\nRest 90 seconds between sets.",
        "Four-minute pickups", 24, "Complete 4 cycles of 4 min relaxed jogging and 2 min easy walking. Use a pace you can repeat for all four cycles.",
        "Use brisk walks for the pickups or repeat the week 3 interval lengths."),
      session(5, "Carries & a route comparison", "Walk 5 min and practice 8 hip hinges.",
        "Dumbbell Romanian deadlift · 3 × 8\nSuitcase carry · 3 × 35 seconds per side\nRest 90 seconds between sets.",
        "Landmark walk revisited", 26, "Repeat your week 3 route at the same conversational effort. Note where you reach at 13 min, then walk back. Compare landmarks and how the walk felt.",
        "If you used a 10-minute turnaround in week 3, use it again."),
    ],
  },
];
