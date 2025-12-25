You need to build a function deepQuery(obj, path) that can extract data from deeply nested objects and arrays using a query string.
The query string should support:

1. Dot notation (user.profile.name)

2. Array index (posts[1].title)

3. Wildcard (posts[*].title)

4. Filter (posts[?author=='John'].title)


#code here
Example Input:

const data = {
  user: {
    profile: { name: "Alice" },
    posts: [
      { title: "Post1", author: "John" },
      { title: "Post2", author: "Alice" },
      { title: "Post3", author: "John" }
    ]
  }
};

Example Queries & Expected Outputs:

1. user.profile.name
Output: "Alice"

2. posts[1].title
Output: "Post2"

3. posts[*].title
Output: ["Post1", "Post2", "Post3"]

4. posts[?author=='John'].title
Output: ["Post1", "Post3"]
