export type FeedValidationResult = {
  id: string;
  title: string;
  link?: string;
  description?: string;
  icon?: string;
};

// export type FeedValidationResult =
//   | {
//       valid: true;
//       title?: string;
//       link?: string;
//       description?: string;
//       icon?: string;
//     }
//   | {
//       valid: false;
//       error: string;
//     };
