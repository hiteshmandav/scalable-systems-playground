const siteName = "The Systems Notebook";

export const l10n = {
  locale: "en",
  site: {
    name: siteName,
    homeLabel: `${siteName} home`,
    titleTemplate: `%s | ${siteName}`,
    description:
      "An interactive engineering laboratory to explore, build and understand scalable systems.",
  },
  notebook: {
    journal: "INDEPENDENT ENGINEERING JOURNAL",
    volume: "VOL. 01 — 2026",
    subtitle: "A LABORATORY FOR SYSTEM DESIGN",
    motto: "Think in systems.",
    method: "BUILD · OBSERVE · UNDERSTAND",
    pageLabel: "Notebook page",
    tabsLabel: "Notebook pages",
    tabs: {
      overview: { label: "Overview", compactLabel: "Overview" },
      experiments: { label: "Experiments", compactLabel: "Exp" },
      architecture: { label: "Architecture", compactLabel: "Arch" },
    },
    footerLabel: "Project and contact links",
    github: "GitHub",
    linkedin: "LinkedIn",
    medium: "Medium",
    email: "Email me",
    hire: "Hire me",
    hireSubject: "Hiring inquiry for Hitesh Mandav",
    theme: {
      toggle: "Toggle theme",
      light: "Switch to light theme",
      dark: "Switch to dark theme",
    },
  },
  overview: {
    bookmark: "By Hitesh Mandav",
    heading: {
      beforeEmphasis: "Understand the systems ",
      emphasis: "behind",
      afterEmphasis: " the software.",
    },
    description:
      "Explore scalable software through interactive experiments and architecture walkthroughs.",
    experimentsLink: "Browse experiments",
    diagram: {
      heading: "A request through the system",
      caption:
        "The gateway routes client requests to a service. The service checks the cache or reads from the database.",
      client: "Client",
      gateway: "Gateway",
      service: "Service",
      cache: "Cache",
      database: "Database",
    },
    highlights: {
      heading: "Explore the notebook",
      experiment: {
        title: "Count-Min Sketch",
        description:
          "Insert words, watch the hash functions route them to counters, and see when collisions change a frequency estimate.",
        action: "Open the experiment",
      },
      architecture: {
        title: "Follow the request",
        description:
          "Trace how a request reaches an application service and see where routing, caching, and persistence fit.",
        action: "Explore the architecture",
      },
    },
  },
  architecture: {
    heading: "Follow the request",
    description:
      "This conceptual diagram traces a request through a gateway, application services, and a shared data layer.",
    diagram: {
      heading: "SYSTEM TOPOLOGY",
      caption: "FIG. 001 / DISTRIBUTED ARCHITECTURE",
      modelView: "MODEL VIEW",
      ariaLabel:
        "Conceptual request flow from clients through an API gateway and application services to a cache and database.",
      client: { title: "CLIENT", description: "Requests" },
      gateway: { title: "API GATEWAY", description: "Routing" },
      services: { title: "APP SERVICES", description: "Business logic" },
      data: { title: "DATA LAYER", description: "Cache + Database" },
    },
  },
  experiments: {
    bookmark: "Contents",
    heading: "Experiment index",
    conceptsLabel: "Study concepts",
    openLink: (title: string) => `Open ${title}`,
    status: {
      available: "Available",
      "in-development": "In development",
      planned: "Planned",
    },
    countMinSketch: {
      title: "Count-Min Sketch",
      category: "Data structures",
      description:
        "Explore probabilistic frequency estimation, hash collisions and memory trade-offs.",
      concepts: ["Hash Functions", "Probability", "Memory Trade-offs"],
      studyQuestion:
        "How much memory can we save before estimates become unreliable?",
    },
    countMinSketchPreview: {
      heading: "Frequency matrix",
      summary: "4 hash functions · sample counters",
    },
    countMinSketchPage: {
      backLink: "All experiments",
      introduction:
        "Estimate word frequencies with a fixed grid of counters. Hash collisions can push an estimate above the true count.",
      contentsLabel: "On this page",
      guides: {
        heading: "Guided experiments",
        select: "Choose a scenario",
        stream: (count: number, word: string) =>
          `${count} events · query “${word}”`,
        actual: (count: number) => `Actual frequency: ${count}`,
        replace:
          "Loading a run replaces the current sketch and its input stream.",
        loadConfiguration: (dimensions: string) => `Load ${dimensions} run`,
        loaded: (title: string, dimensions: string) =>
          `Loaded ${title} at ${dimensions}.`,
        busy: "Finish playback or reset the sketch to load a run.",
        configuration: "Rows × columns",
        estimate: "Estimate",
        error: "Error",
        storage: "Counter storage",
        scenarios: {
          exact: {
            title: "Exact frequency",
            observation:
              "The stream repeats “cache” three times. Every selected bucket reads 3 because it contains only that word.",
          },
          collision: {
            title: "Collision-heavy grid",
            observation:
              "With one bucket, all 16 events share the same counter. The sketch estimates 16 for “ghost” although it never appeared. Inspect the shared bucket to see which words raised the count.",
          },
          width: {
            title: "Increase width",
            observation:
              "Replay the same stream with one row and more buckets. In this stream the estimate for “cache” drops from 9 to 7 to 6 as the buckets split. Other widths and streams can give different results.",
          },
          depth: {
            title: "Increase depth",
            observation:
              "At eight columns, the first row reads 7 for “cache” because it shares a bucket. The second row reads 6 and recovers the exact count. With the same stream and width, adding rows can lower the minimum or leave it unchanged.",
          },
          memory: {
            title: "Memory versus accuracy",
            observation:
              "The first three shapes all store eight counters and give different estimates for “worker”. The larger grid uses more counter storage and gives an exact count for this word. Results depend on which collisions affect the query.",
          },
        },
      },
      simulator: {
        heading: "Simulator",
        configuration: {
          heading: "Sketch dimensions",
          depth: "Rows (hash functions)",
          width: "Columns (buckets per row)",
          apply: "Apply dimensions",
          reset: "Reset sketch",
          resetNote:
            "Applying new dimensions clears the sketch and the input stream.",
          invalid: (depth: number, width: number) =>
            `Enter whole numbers from 1 to ${depth} for rows and 1 to ${width} for columns.`,
          unchanged: "The sketch already has these dimensions.",
          applied: (depth: number, width: number) =>
            `Dimensions changed to ${depth} rows and ${width} columns. The sketch is empty.`,
          resetComplete: "The sketch and input stream are empty.",
        },
        stream: {
          bulkHeading: "Bulk insertion",
          single: "Word to insert",
          insert: "Insert word",
          bulk: "Words to insert in bulk",
          insertBulk: "Insert batch",
          animateBulk: "Animate batch",
          sample: "Insert sample",
          rules: (limit: number) =>
            `Words are case-sensitive and split on whitespace. Punctuation stays attached. A batch can contain up to ${limit} words.`,
          recent: "Recent insertions",
          empty: "The input stream is empty.",
          inserted: (count: number) =>
            `Inserted ${count} ${count === 1 ? "word" : "words"}.`,
          overflow: (count: number) =>
            `A counter reached its limit. ${count} ${count === 1 ? "word was" : "words were"} inserted before processing stopped.`,
        },
        playback: {
          controls: "Animation controls",
          play: "Play",
          pause: "Pause",
          step: "Next step",
          skip: "Skip to end",
          speed: "Animation speed",
          speedValue: (speed: number) => `${speed}×`,
          inserts: (word: string) => `Inserting “${word}”`,
          searches: (word: string) => `Searching for “${word}”`,
          insertedWord: (word: string) => `Inserted “${word}”`,
          searchedWord: (word: string) => `Searched for “${word}”`,
          blockedWord: (word: string) => `Could not insert “${word}”`,
          batchProgress: (current: number, total: number) =>
            `${current} of ${total}`,
          route: (name: string, seed: number) => `${name} · seed ${seed}`,
          modulo: (hash: number, width: number, bucket: number) =>
            `${hash} % ${width} = ${bucket}`,
          increment: (previous: number) => `${previous} → ${previous + 1}`,
          read: (count: number) => `Read ${count}`,
          word: "Send the word to each row’s hash function.",
          hash: (row: number, value: number) =>
            `Row ${row} produced hash ${value}.`,
          bucket: (row: number, bucket: number) =>
            `Row ${row} selects bucket ${bucket}.`,
          incrementNote:
            "Preview the increment. The word is counted after every row is processed.",
          readNote: "Read the counter in the selected bucket.",
          blocked:
            "One of this word’s counters is full. Its counters stay unchanged.",
          completedInsert: "All selected counters increased by one.",
          queryResult: (counts: string, minimum: number) =>
            `min(${counts}) = ${minimum}`,
          pendingQuery: "Reading the counters…",
        },
        query: {
          heading: "Estimate a frequency",
          word: "Word to search for",
          estimate: "Estimate frequency",
          empty:
            "Search for a word to compare its estimate with the actual count.",
          result: (word: string) => `Frequency of “${word}”`,
          estimated: "Estimated frequency",
          actual: "Actual frequency",
          error: "Absolute error",
          exact: "Exact for this word",
          overestimated: "Overestimated",
          minimum: "Minimum",
          minimumLabel: (counts: string, estimate: number) =>
            `min(${counts}) = ${estimate}`,
          rowReading: (row: number, bucket: number, count: number) =>
            `Row ${row}, bucket ${bucket} → ${count}`,
          collisionNote:
            "A word that never appeared can still have a positive estimate if other words filled all its selected buckets.",
        },
        errors: {
          singleEmpty: "Enter one word.",
          bulkEmpty: "Enter at least one word.",
          singleMultiple: "Enter one word without spaces.",
          wordLength: (limit: number) =>
            `Use words of at most ${limit} characters.`,
          batchSize: (limit: number) =>
            `Enter at most ${limit} words per batch.`,
          inputLength:
            "This input is too long. Enter a shorter word or a smaller batch.",
        },
        metrics: {
          heading: "Sketch metrics",
          total: "Inserted events",
          unique: "Unique words (reference)",
          dimensions: "Rows × columns",
          counters: "Total counters",
          memory: "Raw counter storage",
          bytes: (count: number) => `${count} bytes`,
          occupied: "Occupied buckets",
          occupancy: "Bucket occupancy",
          note: "Storage counts four bytes per counter. JavaScript overhead is excluded. The teaching reference keeps exact counts and grows with the number of distinct words.",
        },
      },
      matrix: {
        heading: "Sketch grid",
        regionLabel: "Scrollable sketch grid",
        dimensions: (depth: number, width: number) =>
          `${depth} hash rows × ${width} buckets per row`,
        rowHeading: "Hash",
        bucketLabel: (index: number) => `Bucket ${index}`,
        seedLabel: (seed: number) => `Seed ${seed}`,
        queryMatch: "Search bucket",
        queryMinimum: "Minimum search bucket",
        activeHash: "Active hash function",
        selectedBucket: "Selected bucket",
        previewIncrement: "Pending increment",
        recentIncrement: "Incremented bucket",
        inspectLabel: (row: number, bucket: number, count: number) =>
          `Row ${row}, bucket ${bucket}, count ${count}.`,
        sharedLabel: (count: number) => `Shared by ${count} distinct words.`,
        inspectionHint:
          "Select a bucket to inspect it. × marks a shared bucket. Use arrow keys to move within the grid.",
        queryLegend:
          "Dashed outlines mark search buckets. Double outlines mark the minimum.",
        algorithms: {
          murmur3: "Murmur3",
          xxhash32: "xxHash32",
          jenkins: "Jenkins",
          fnv1a: "FNV-1a",
          djb2: "DJB2",
          sdbm: "SDBM",
          crc32: "CRC-32",
          dek: "DEK",
        },
      },
      inspector: {
        heading: (row: number, bucket: number) =>
          `Row ${row} · bucket ${bucket}`,
        committed: (count: number) => `Committed count: ${count}`,
        contributors: (count: number) =>
          `${count} distinct ${count === 1 ? "contributor" : "contributors"}`,
        empty: "No inserted words map to this bucket yet.",
        wordCount: (count: number) => `× ${count}`,
        close: "Close bucket inspection",
        previous: "Previous contributors",
        next: "Next contributors",
        page: (page: number, total: number) => `Page ${page} of ${total}`,
        note: "The sketch stores one combined count. The teaching reference remembers which words contributed and how many times each appeared.",
      },
      reading: {
        navLabel: "Algorithm",
        heading: "How Count-Min Sketch works",
        problemHeading: "When exact counts get expensive",
        problem:
          "An exact hash map keeps a key and a count for every distinct event. In a stream with millions of distinct keys, the map keeps growing even if you only need rough counts for a few known keys. Count-Min Sketch fixes the size of its counter array and lets different keys share counters.",
        comparison: {
          label: "Exact and approximate frequency counting",
          columns: ["Count method", "What it stores", "What it returns"],
          rows: [
            [
              "Exact hash map",
              "One key and count per distinct value, plus map overhead",
              "The exact count and the stored keys",
            ],
            [
              "Count-Min Sketch",
              "A width × depth counter matrix and one hash per row",
              "An estimate for a key you supply",
            ],
          ],
        },
        gridHeading: "One bucket per row",
        dimensions:
          "Width is the number of buckets in each row. Depth is the number of hash rows. Each row maps the word to exactly one bucket. More columns give words more places to land, while more rows give the query more chances to find a bucket with less collision noise.",
        insertHeading: "Insert a word",
        insertDescription:
          "Hash the word once per row. Take each hash value modulo the number of buckets, then add one to the counter in that bucket.",
        queryHeading: "Estimate its frequency",
        queryDescription:
          "Read the same buckets and take the minimum. Each relevant counter contains every occurrence of the word, plus any collisions. The minimum picks the least inflated counter. The maximum and mean can preserve more collision error, and the sum counts each occurrence once per row.",
        example: {
          heading: "Worked example · the final “cache” in the sample stream",
          intro:
            "The default sketch has four rows and eight buckets per row. The final “cache” goes to buckets 5, 3, 7, and 2, in row order.",
          columns: [
            "Hash row",
            "Bucket index",
            "Before insert",
            "After insert",
          ],
          rows: [
            ["Murmur3", 5, 6, 7],
            ["xxHash32", 3, 5, 6],
            ["Jenkins", 7, 8, 9],
            ["FNV-1a", 2, 5, 6],
          ],
          result:
            "The estimate is min(7, 6, 9, 6) = 6, equal to the true frequency. “replica” added one to the first bucket and “queue” added three to the third. The other two selected counters contain only “cache”.",
        },
        collisionsHeading: "Where the error comes from",
        collisions:
          "When two words hash to the same bucket in a row, both increment the same integer. The sketch has no per-word record in that cell. As long as the stream only adds events and counters do not overflow, every selected counter is at least the true count. If every selected bucket collides, even an unseen word can have a positive estimate.",
        accuracyHeading: "Sizing for an error budget",
        accuracyIntro:
          "Epsilon (ε) is the fraction of the entire stream allowed as extra count. Delta (δ) is the allowed chance of exceeding that error budget for a fixed query. Smaller ε calls for more buckets, and smaller δ calls for more rows.",
        dimensionsFormula: "Width = ⌈e / ε⌉ · Depth = ⌈ln(1 / δ)⌉",
        bound:
          "With probability at least 1 − δ, the estimate for a fixed key is at most its true frequency plus εN, where N is the total number of inserted events. The error is additive. At ε = 0.01, a stream of 100,000 events allows up to 1,000 extra counts under the bound, even for a rare key.",
        sizingExample:
          "For ε = 0.01 and δ = 0.01, the formula gives 272 columns and 5 rows. With four-byte counters, that is 5,440 bytes of raw counter storage. This example illustrates theory at a size beyond the simulator’s grid.",
        hashing:
          "The proof independently chooses each row’s hash from a pairwise-independent family. The simulator offers eight non-cryptographic algorithms with fixed seeds so runs are reproducible. Its one-sided counting invariant still holds, but its observed errors do not come with the textbook probability bound.",
        paper: {
          label: "Cormode and Muthukrishnan’s original paper",
          href: "https://www.cs.ox.ac.uk/people/graham.cormode/pubs/html/CormodeMuthukrishnan04CMJalg.html",
        },
        complexityHeading: "Cost and limits",
        complexity: [
          [
            "Insert and query",
            "O(depth) counter accesses each. Hashing a key of L bytes costs O(depth × L) in this implementation.",
          ],
          [
            "Counter storage",
            "O(width × depth). This engine uses four bytes per counter in a Uint32Array. Raw counter bytes exclude JavaScript overhead and the teaching reference.",
          ],
          [
            "Overflow and time windows",
            "The engine rejects an insertion if any affected counter has reached 4,294,967,295. This variant adds events and can reset the matrix. Time windows, decay, and generalized turnstile updates require a different design.",
          ],
          [
            "When to use exact counts",
            "Choose exact counts for small key sets, item enumeration, billing, quotas, or decisions that require an exact threshold. The sketch can answer queries for keys you already have.",
          ],
        ],
      },
      applications: {
        navLabel: "Use cases",
        heading: "Where sketches fit",
        entries: [
          {
            title: "High-volume event streams",
            problem:
              "A telemetry collector may see millions of distinct event labels. Keeping an exact map for every label can dominate collector memory.",
            approach:
              "Use a sketch to estimate counts for known event labels. Approximate counts suit investigation and coarse dashboards. Group events into time windows and keep an exact counter for any signal that drives a strict alert.",
          },
          {
            title: "Network traffic monitoring",
            problem:
              "A switch observing many flows has limited fast memory for packet and byte counters.",
            approach:
              "Count packets per selected flow key with a sketch and accept some overestimation during triage. Flow classification, interval snapshots, and sampled traces or exact counters help confirm suspicious measurements.",
            source: {
              label: "OpenSketch at USENIX",
              href: "https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/yu",
            },
          },
          {
            title: "Request-frequency tracking",
            problem:
              "A gateway with many tenants or route keys pays to retain and expire exact per-key counters.",
            approach:
              "Estimate traffic for routing investigations and capacity planning, where small rank changes can be tolerated. Keep time windows for comparisons and a separate exact quota mechanism for enforcement.",
          },
          {
            title: "TinyLFU cache admission",
            problem:
              "An exact map of recent requests can consume memory for keys that were never admitted to the cache.",
            approach:
              "A compact frequency sketch can compare a candidate with an eviction victim. Occasional ranking errors are acceptable when the goal is better hit rates across many requests. Recent-history aging and a policy for choosing eviction candidates complete the design.",
            source: {
              label: "TinyLFU paper",
              href: "https://arxiv.org/abs/1512.00727",
            },
          },
          {
            title: "Search queries and trending terms",
            problem:
              "Most queries in a long-tailed search stream occur rarely, making exact per-query histories expensive.",
            approach:
              "Estimate counts for candidate terms in recent windows, then compare against an earlier baseline. Use a candidate list or a heavy-hitter algorithm to discover terms and validate close rankings when order matters.",
          },
          {
            title: "Distributed stream processing",
            problem:
              "Shuffling large per-key maps from many workers can cost more memory and network bandwidth than moving compact summaries.",
            approach:
              "Workers build compatible sketches and send one summary per window. A reducer adds corresponding counters before querying. Approximate counts suit analytics where bounded error is acceptable. The pipeline still needs window alignment, compatible hashes, and protection against duplicate inputs.",
            source: {
              label: "Spark CountMinSketch API",
              href: "https://spark.apache.org/docs/latest/api/java/org/apache/spark/util/sketch/CountMinSketch.html",
            },
          },
        ],
        diagram: {
          heading: "Merging a window across workers",
          left: ["Worker A", "Partition A sketch"],
          right: ["Worker B", "Partition B sketch"],
          merge: ["Reducer", "Add matching counters"],
          query: ["Analytics", "Query the merged sketch"],
          note: "Each worker uses the same width, depth, hash algorithms, seeds, key encoding, and time window. The reducer adds the two matrices cell by cell, then takes the minimum for each queried key.",
        },
      },
      takeaways: {
        heading: "Key takeaways",
        points: [
          "One insertion increments one bucket per row. One query reads those buckets and returns the minimum.",
          "Collisions add to counts. Width spreads collisions across buckets, while depth gives the minimum more rows to choose from.",
          "The counter array has fixed size. Use an exact map when you need the keys themselves or exact counts.",
        ],
      },
      streamUpdates: {
        heading: "Time windows and removing events",
        intro:
          "The simulator counts insertions until reset. A stream processor can add expiration and retractions using the same counter layout.",
        windowsHeading: "Fixed and rolling windows",
        windows:
          "For fixed five-minute windows, route each event by its timestamp. An event at 10:04 goes into the 10:00–10:05 sketch, and an event at 10:05 goes into the next one. For a rolling five-minute estimate, keep one compatible sketch per minute. Add corresponding counters from the slices that overlap the window, then query the combined matrix. Drop a slice once it fully expires, or subtract its counters if you maintain a running sum.",
        expiration:
          "A partially overlapping slice can include events outside the window. Shorter slices reduce that boundary error at the cost of more sketches. For exact expiration at the cutoff, keep a timestamped queue or event log so you know which events to undo. The frequency estimate can still have collision error.",
        windowsSource: {
          label: "Datar et al. on sliding-window statistics",
          href: "https://epubs.siam.org/doi/10.1137/S0097539701398363",
        },
        removalHeading: "Undoing an insertion",
        removal:
          "To retract a known event, hash its original key with the same configuration and subtract one from the same bucket in every row. If a bucket contains three “cache” events and two “queue” events, retracting one “cache” takes the shared counter from five to four, leaving both “queue” events counted.",
        validation:
          "Use an event ID and a record of which events were counted to verify that each retraction is applied once. A positive estimate can come entirely from collisions, so it cannot validate a deletion. The usual minimum remains an upper bound when every key’s net count is nonnegative and counters have not overflowed.",
        removalSource: {
          label: "Cormode on Count-Min Sketch updates",
          href: "https://www.cs.ox.ac.uk/people/graham.cormode/pubs/papers/cmencyc.pdf",
        },
      },
    },
    rateLimiter: {
      title: "Rate Limiter",
      category: "Distributed systems",
      description:
        "Compare fixed window, sliding window and token bucket algorithms.",
      concepts: ["Token Bucket", "Sliding Window", "Redis"],
    },
    loadBalancer: {
      title: "Load Balancer",
      category: "Traffic management",
      description:
        "Explore request distribution and compare different routing strategies.",
      concepts: ["Round Robin", "Least Connections", "Health Checks"],
    },
  },
} as const;
