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
];
