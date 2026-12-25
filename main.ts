import posts from "./POSTS.json" with { type: "json" };

// Print the X post URLs submitted for the make.fun Boost bounty.
for (const url of posts.posts) {
  console.log(url);
}
console.log(`Total: ${posts.posts.length} posts for make.fun`);
