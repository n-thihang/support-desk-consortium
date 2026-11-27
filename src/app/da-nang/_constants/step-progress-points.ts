// Define progress points for each step based on Scene.tsx timeline
// Total duration: 2.3 (10 steps of 0.2 + 1 step of 0.3)

// export const STEP_PROGRESS_POINTS_DESKTOP = [
//   0, // Initial position (z: 2.5)
//   0.0565, // Step 1: Da Nang International Airport
//   0.14, // Step 2: Dragon Bridge
//   0.227, // Step 3: Hoi An Ancient Town
//   0.311, // Step 4: My Son Sanctuary
//   0.396, // Step 5: Ba Na Hills
//   0.481, // Step 6: Da Nang IT Park
//   0.566, // Step 7: Da Nang Software Park 1
//   0.652, // Step 8: Da Nang City Administrative Center
//   0.736, // Step 9: Da Nang Software Park 2
//   0.821, // Step 10: Tien Sa Port
//   0.995, // Step 11: End shot
// ]

export const STEP_PROGRESS_POINTS_DESKTOP = [
  0, // Initial position (z: 2.5)
  0.0615, // Step 1: Da Nang International Airport
  0.145, // Step 2: Dragon Bridge
  0.232, // Step 3: Hoi An Ancient Town
  0.316, // Step 4: My Son Sanctuary
  0.401, // Step 5: Ba Na Hills
  0.486, // Step 6: Da Nang IT Park
  0.571, // Step 7: Da Nang Software Park 1
  0.657, // Step 8: Da Nang City Administrative Center
  0.741, // Step 9: Da Nang Software Park 2
  0.826, // Step 10: Tien Sa Port
  1, // Step 11: End shot
]

export const STEP_PROGRESS_POINTS_MOBILE = [
  0, // Initial position (z: 2.5)
  0.0565, // Step 1: Da Nang International Airport
  0.1407, // Step 2: Dragon Bridge
  0.2265, // Step 3: Hoi An Ancient Town
  0.3105, // Step 4: My Son Sanctuary
  0.3955, // Step 5: Ba Na Hills
  0.481, // Step 6: Da Nang IT Park
  0.5682, // Step 7: Da Nang Software Park 1
  0.6517, // Step 8: Da Nang City Administrative Center
  0.7365, // Step 9: Da Nang Software Park 2
  0.821, // Step 10: Tien Sa Port
  0.995, // Step 11: End shot
]

// Helper to get the right progress points based on screen size
export const getStepProgressPoints = (isDesktop: boolean) =>
  isDesktop ? STEP_PROGRESS_POINTS_DESKTOP : STEP_PROGRESS_POINTS_MOBILE
