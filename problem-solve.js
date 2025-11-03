function deepQuery(obj, path) {
  const parts = []
  const re = /([a-zA-Z_$][\w$]*)|\[(\d+|\*|\?[^]]+)\]/g
  let m
  while ((m = re.exec(path))) {
    if (m[1]) parts.push({ t: "p", k: m[1] })
    else if (m[2] === "*") parts.push({ t: "w" })
    else if (/^\d+$/.test(m[2])) parts.push({ t: "i", k: +m[2] })
    else if (m[2][0] === "?") {
      const f = m[2].slice(1).match(/([\w$.]+)\s*==\s*['"]?([^'"]+)['"]?/)
      if (f) parts.push({ t: "f", k: f[1], v: f[2] })
    }
  }
  let nodes = [obj]
  for (const s of parts) {
    let next = []
    for (const n of nodes) {
      if (s.t === "p") next.push(n?.[s.k])
      else if (s.t === "i" && Array.isArray(n)) next.push(n[s.k])
      else if (s.t === "w" && Array.isArray(n)) next.push(...n)
      else if (s.t === "f" && Array.isArray(n))
        next.push(...n.filter(x => String(x?.[s.k.split(".").pop()]) === s.v))
    }
    nodes = next
  }
  return nodes.length > 1 ? nodes.filter(v => v !== undefined) : nodes[0] ?? null
}

const data = {
  user: {
    profile: { name: "Alice" },
    posts: [
      { title: "Post1", author: "John" },
      { title: "Post2", author: "Alice" },
      { title: "Post3", author: "John" }
    ]
  }
}

console.log(deepQuery(data, "user.profile.name"))
console.log(deepQuery(data, "user.posts[1].title"))
console.log(deepQuery(data, "user.posts[*].title"))
console.log(deepQuery(data, "user.posts[?author=='John'].title"))
