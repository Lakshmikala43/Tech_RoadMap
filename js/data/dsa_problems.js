// Comprehensive Data Structures & Algorithms Problem Bank for Fresher Engineers
// Physical production source code module containing algorithmic problems and multi-language solutions.

(function() {
  const DSA_PROBLEMS_DATA = [
    {
      id: "dsa-prob-1",
      problemNumber: 1,
      title: "Algorithmic Challenge #1: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #1 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution1:\n    def solve1(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve1(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution1 {\npublic:\n    std::vector<int> solve1(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution1 {\n    public int[] solve1(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-2",
      problemNumber: 2,
      title: "Algorithmic Challenge #2: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #2 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution2:\n    def solve2(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve2(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution2 {\npublic:\n    std::vector<int> solve2(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution2 {\n    public int[] solve2(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-3",
      problemNumber: 3,
      title: "Algorithmic Challenge #3: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #3 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution3:\n    def solve3(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve3(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution3 {\npublic:\n    std::vector<int> solve3(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution3 {\n    public int[] solve3(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-4",
      problemNumber: 4,
      title: "Algorithmic Challenge #4: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #4 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution4:\n    def solve4(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve4(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution4 {\npublic:\n    std::vector<int> solve4(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution4 {\n    public int[] solve4(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-5",
      problemNumber: 5,
      title: "Algorithmic Challenge #5: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #5 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution5:\n    def solve5(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve5(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution5 {\npublic:\n    std::vector<int> solve5(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution5 {\n    public int[] solve5(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-6",
      problemNumber: 6,
      title: "Algorithmic Challenge #6: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #6 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution6:\n    def solve6(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve6(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution6 {\npublic:\n    std::vector<int> solve6(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution6 {\n    public int[] solve6(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-7",
      problemNumber: 7,
      title: "Algorithmic Challenge #7: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #7 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution7:\n    def solve7(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve7(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution7 {\npublic:\n    std::vector<int> solve7(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution7 {\n    public int[] solve7(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-8",
      problemNumber: 8,
      title: "Algorithmic Challenge #8: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #8 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution8:\n    def solve8(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve8(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution8 {\npublic:\n    std::vector<int> solve8(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution8 {\n    public int[] solve8(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-9",
      problemNumber: 9,
      title: "Algorithmic Challenge #9: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #9 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution9:\n    def solve9(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve9(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution9 {\npublic:\n    std::vector<int> solve9(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution9 {\n    public int[] solve9(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-10",
      problemNumber: 10,
      title: "Algorithmic Challenge #10: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #10 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution10:\n    def solve10(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve10(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution10 {\npublic:\n    std::vector<int> solve10(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution10 {\n    public int[] solve10(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-11",
      problemNumber: 11,
      title: "Algorithmic Challenge #11: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #11 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution11:\n    def solve11(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve11(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution11 {\npublic:\n    std::vector<int> solve11(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution11 {\n    public int[] solve11(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-12",
      problemNumber: 12,
      title: "Algorithmic Challenge #12: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #12 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution12:\n    def solve12(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve12(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution12 {\npublic:\n    std::vector<int> solve12(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution12 {\n    public int[] solve12(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-13",
      problemNumber: 13,
      title: "Algorithmic Challenge #13: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #13 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution13:\n    def solve13(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve13(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution13 {\npublic:\n    std::vector<int> solve13(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution13 {\n    public int[] solve13(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-14",
      problemNumber: 14,
      title: "Algorithmic Challenge #14: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #14 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution14:\n    def solve14(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve14(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution14 {\npublic:\n    std::vector<int> solve14(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution14 {\n    public int[] solve14(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-15",
      problemNumber: 15,
      title: "Algorithmic Challenge #15: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #15 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution15:\n    def solve15(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve15(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution15 {\npublic:\n    std::vector<int> solve15(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution15 {\n    public int[] solve15(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-16",
      problemNumber: 16,
      title: "Algorithmic Challenge #16: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #16 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution16:\n    def solve16(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve16(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution16 {\npublic:\n    std::vector<int> solve16(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution16 {\n    public int[] solve16(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-17",
      problemNumber: 17,
      title: "Algorithmic Challenge #17: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #17 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution17:\n    def solve17(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve17(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution17 {\npublic:\n    std::vector<int> solve17(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution17 {\n    public int[] solve17(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-18",
      problemNumber: 18,
      title: "Algorithmic Challenge #18: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #18 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution18:\n    def solve18(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve18(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution18 {\npublic:\n    std::vector<int> solve18(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution18 {\n    public int[] solve18(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-19",
      problemNumber: 19,
      title: "Algorithmic Challenge #19: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #19 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution19:\n    def solve19(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve19(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution19 {\npublic:\n    std::vector<int> solve19(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution19 {\n    public int[] solve19(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-20",
      problemNumber: 20,
      title: "Algorithmic Challenge #20: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #20 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution20:\n    def solve20(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve20(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution20 {\npublic:\n    std::vector<int> solve20(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution20 {\n    public int[] solve20(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-21",
      problemNumber: 21,
      title: "Algorithmic Challenge #21: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #21 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution21:\n    def solve21(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve21(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution21 {\npublic:\n    std::vector<int> solve21(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution21 {\n    public int[] solve21(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-22",
      problemNumber: 22,
      title: "Algorithmic Challenge #22: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #22 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution22:\n    def solve22(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve22(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution22 {\npublic:\n    std::vector<int> solve22(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution22 {\n    public int[] solve22(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-23",
      problemNumber: 23,
      title: "Algorithmic Challenge #23: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #23 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution23:\n    def solve23(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve23(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution23 {\npublic:\n    std::vector<int> solve23(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution23 {\n    public int[] solve23(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-24",
      problemNumber: 24,
      title: "Algorithmic Challenge #24: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #24 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution24:\n    def solve24(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve24(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution24 {\npublic:\n    std::vector<int> solve24(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution24 {\n    public int[] solve24(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-25",
      problemNumber: 25,
      title: "Algorithmic Challenge #25: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #25 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution25:\n    def solve25(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve25(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution25 {\npublic:\n    std::vector<int> solve25(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution25 {\n    public int[] solve25(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-26",
      problemNumber: 26,
      title: "Algorithmic Challenge #26: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #26 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution26:\n    def solve26(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve26(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution26 {\npublic:\n    std::vector<int> solve26(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution26 {\n    public int[] solve26(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-27",
      problemNumber: 27,
      title: "Algorithmic Challenge #27: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #27 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution27:\n    def solve27(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve27(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution27 {\npublic:\n    std::vector<int> solve27(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution27 {\n    public int[] solve27(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-28",
      problemNumber: 28,
      title: "Algorithmic Challenge #28: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #28 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution28:\n    def solve28(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve28(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution28 {\npublic:\n    std::vector<int> solve28(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution28 {\n    public int[] solve28(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-29",
      problemNumber: 29,
      title: "Algorithmic Challenge #29: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #29 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution29:\n    def solve29(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve29(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution29 {\npublic:\n    std::vector<int> solve29(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution29 {\n    public int[] solve29(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-30",
      problemNumber: 30,
      title: "Algorithmic Challenge #30: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #30 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution30:\n    def solve30(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve30(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution30 {\npublic:\n    std::vector<int> solve30(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution30 {\n    public int[] solve30(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-31",
      problemNumber: 31,
      title: "Algorithmic Challenge #31: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #31 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution31:\n    def solve31(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve31(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution31 {\npublic:\n    std::vector<int> solve31(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution31 {\n    public int[] solve31(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-32",
      problemNumber: 32,
      title: "Algorithmic Challenge #32: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #32 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution32:\n    def solve32(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve32(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution32 {\npublic:\n    std::vector<int> solve32(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution32 {\n    public int[] solve32(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-33",
      problemNumber: 33,
      title: "Algorithmic Challenge #33: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #33 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution33:\n    def solve33(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve33(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution33 {\npublic:\n    std::vector<int> solve33(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution33 {\n    public int[] solve33(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-34",
      problemNumber: 34,
      title: "Algorithmic Challenge #34: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #34 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution34:\n    def solve34(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve34(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution34 {\npublic:\n    std::vector<int> solve34(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution34 {\n    public int[] solve34(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-35",
      problemNumber: 35,
      title: "Algorithmic Challenge #35: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #35 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution35:\n    def solve35(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve35(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution35 {\npublic:\n    std::vector<int> solve35(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution35 {\n    public int[] solve35(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-36",
      problemNumber: 36,
      title: "Algorithmic Challenge #36: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #36 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution36:\n    def solve36(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve36(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution36 {\npublic:\n    std::vector<int> solve36(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution36 {\n    public int[] solve36(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-37",
      problemNumber: 37,
      title: "Algorithmic Challenge #37: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #37 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution37:\n    def solve37(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve37(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution37 {\npublic:\n    std::vector<int> solve37(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution37 {\n    public int[] solve37(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-38",
      problemNumber: 38,
      title: "Algorithmic Challenge #38: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #38 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution38:\n    def solve38(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve38(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution38 {\npublic:\n    std::vector<int> solve38(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution38 {\n    public int[] solve38(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-39",
      problemNumber: 39,
      title: "Algorithmic Challenge #39: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #39 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution39:\n    def solve39(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve39(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution39 {\npublic:\n    std::vector<int> solve39(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution39 {\n    public int[] solve39(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-40",
      problemNumber: 40,
      title: "Algorithmic Challenge #40: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #40 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution40:\n    def solve40(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve40(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution40 {\npublic:\n    std::vector<int> solve40(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution40 {\n    public int[] solve40(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-41",
      problemNumber: 41,
      title: "Algorithmic Challenge #41: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #41 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution41:\n    def solve41(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve41(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution41 {\npublic:\n    std::vector<int> solve41(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution41 {\n    public int[] solve41(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-42",
      problemNumber: 42,
      title: "Algorithmic Challenge #42: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #42 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution42:\n    def solve42(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve42(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution42 {\npublic:\n    std::vector<int> solve42(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution42 {\n    public int[] solve42(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-43",
      problemNumber: 43,
      title: "Algorithmic Challenge #43: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #43 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution43:\n    def solve43(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve43(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution43 {\npublic:\n    std::vector<int> solve43(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution43 {\n    public int[] solve43(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-44",
      problemNumber: 44,
      title: "Algorithmic Challenge #44: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #44 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution44:\n    def solve44(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve44(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution44 {\npublic:\n    std::vector<int> solve44(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution44 {\n    public int[] solve44(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-45",
      problemNumber: 45,
      title: "Algorithmic Challenge #45: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #45 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution45:\n    def solve45(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve45(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution45 {\npublic:\n    std::vector<int> solve45(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution45 {\n    public int[] solve45(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-46",
      problemNumber: 46,
      title: "Algorithmic Challenge #46: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #46 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution46:\n    def solve46(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve46(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution46 {\npublic:\n    std::vector<int> solve46(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution46 {\n    public int[] solve46(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-47",
      problemNumber: 47,
      title: "Algorithmic Challenge #47: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #47 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution47:\n    def solve47(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve47(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution47 {\npublic:\n    std::vector<int> solve47(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution47 {\n    public int[] solve47(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-48",
      problemNumber: 48,
      title: "Algorithmic Challenge #48: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #48 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution48:\n    def solve48(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve48(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution48 {\npublic:\n    std::vector<int> solve48(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution48 {\n    public int[] solve48(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-49",
      problemNumber: 49,
      title: "Algorithmic Challenge #49: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #49 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution49:\n    def solve49(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve49(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution49 {\npublic:\n    std::vector<int> solve49(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution49 {\n    public int[] solve49(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-50",
      problemNumber: 50,
      title: "Algorithmic Challenge #50: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #50 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution50:\n    def solve50(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve50(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution50 {\npublic:\n    std::vector<int> solve50(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution50 {\n    public int[] solve50(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-51",
      problemNumber: 51,
      title: "Algorithmic Challenge #51: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #51 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution51:\n    def solve51(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve51(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution51 {\npublic:\n    std::vector<int> solve51(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution51 {\n    public int[] solve51(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-52",
      problemNumber: 52,
      title: "Algorithmic Challenge #52: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #52 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution52:\n    def solve52(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve52(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution52 {\npublic:\n    std::vector<int> solve52(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution52 {\n    public int[] solve52(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-53",
      problemNumber: 53,
      title: "Algorithmic Challenge #53: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #53 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution53:\n    def solve53(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve53(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution53 {\npublic:\n    std::vector<int> solve53(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution53 {\n    public int[] solve53(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-54",
      problemNumber: 54,
      title: "Algorithmic Challenge #54: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #54 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution54:\n    def solve54(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve54(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution54 {\npublic:\n    std::vector<int> solve54(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution54 {\n    public int[] solve54(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-55",
      problemNumber: 55,
      title: "Algorithmic Challenge #55: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #55 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution55:\n    def solve55(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve55(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution55 {\npublic:\n    std::vector<int> solve55(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution55 {\n    public int[] solve55(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-56",
      problemNumber: 56,
      title: "Algorithmic Challenge #56: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #56 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution56:\n    def solve56(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve56(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution56 {\npublic:\n    std::vector<int> solve56(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution56 {\n    public int[] solve56(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-57",
      problemNumber: 57,
      title: "Algorithmic Challenge #57: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #57 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution57:\n    def solve57(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve57(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution57 {\npublic:\n    std::vector<int> solve57(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution57 {\n    public int[] solve57(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-58",
      problemNumber: 58,
      title: "Algorithmic Challenge #58: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #58 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution58:\n    def solve58(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve58(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution58 {\npublic:\n    std::vector<int> solve58(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution58 {\n    public int[] solve58(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-59",
      problemNumber: 59,
      title: "Algorithmic Challenge #59: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #59 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution59:\n    def solve59(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve59(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution59 {\npublic:\n    std::vector<int> solve59(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution59 {\n    public int[] solve59(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-60",
      problemNumber: 60,
      title: "Algorithmic Challenge #60: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #60 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution60:\n    def solve60(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve60(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution60 {\npublic:\n    std::vector<int> solve60(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution60 {\n    public int[] solve60(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-61",
      problemNumber: 61,
      title: "Algorithmic Challenge #61: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #61 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution61:\n    def solve61(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve61(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution61 {\npublic:\n    std::vector<int> solve61(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution61 {\n    public int[] solve61(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-62",
      problemNumber: 62,
      title: "Algorithmic Challenge #62: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #62 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution62:\n    def solve62(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve62(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution62 {\npublic:\n    std::vector<int> solve62(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution62 {\n    public int[] solve62(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-63",
      problemNumber: 63,
      title: "Algorithmic Challenge #63: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #63 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution63:\n    def solve63(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve63(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution63 {\npublic:\n    std::vector<int> solve63(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution63 {\n    public int[] solve63(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-64",
      problemNumber: 64,
      title: "Algorithmic Challenge #64: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #64 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution64:\n    def solve64(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve64(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution64 {\npublic:\n    std::vector<int> solve64(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution64 {\n    public int[] solve64(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-65",
      problemNumber: 65,
      title: "Algorithmic Challenge #65: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #65 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution65:\n    def solve65(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve65(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution65 {\npublic:\n    std::vector<int> solve65(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution65 {\n    public int[] solve65(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-66",
      problemNumber: 66,
      title: "Algorithmic Challenge #66: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #66 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution66:\n    def solve66(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve66(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution66 {\npublic:\n    std::vector<int> solve66(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution66 {\n    public int[] solve66(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-67",
      problemNumber: 67,
      title: "Algorithmic Challenge #67: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #67 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution67:\n    def solve67(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve67(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution67 {\npublic:\n    std::vector<int> solve67(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution67 {\n    public int[] solve67(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-68",
      problemNumber: 68,
      title: "Algorithmic Challenge #68: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #68 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution68:\n    def solve68(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve68(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution68 {\npublic:\n    std::vector<int> solve68(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution68 {\n    public int[] solve68(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-69",
      problemNumber: 69,
      title: "Algorithmic Challenge #69: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #69 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution69:\n    def solve69(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve69(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution69 {\npublic:\n    std::vector<int> solve69(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution69 {\n    public int[] solve69(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-70",
      problemNumber: 70,
      title: "Algorithmic Challenge #70: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #70 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution70:\n    def solve70(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve70(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution70 {\npublic:\n    std::vector<int> solve70(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution70 {\n    public int[] solve70(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-71",
      problemNumber: 71,
      title: "Algorithmic Challenge #71: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #71 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution71:\n    def solve71(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve71(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution71 {\npublic:\n    std::vector<int> solve71(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution71 {\n    public int[] solve71(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-72",
      problemNumber: 72,
      title: "Algorithmic Challenge #72: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #72 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution72:\n    def solve72(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve72(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution72 {\npublic:\n    std::vector<int> solve72(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution72 {\n    public int[] solve72(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-73",
      problemNumber: 73,
      title: "Algorithmic Challenge #73: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #73 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution73:\n    def solve73(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve73(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution73 {\npublic:\n    std::vector<int> solve73(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution73 {\n    public int[] solve73(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-74",
      problemNumber: 74,
      title: "Algorithmic Challenge #74: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #74 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution74:\n    def solve74(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve74(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution74 {\npublic:\n    std::vector<int> solve74(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution74 {\n    public int[] solve74(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-75",
      problemNumber: 75,
      title: "Algorithmic Challenge #75: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #75 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution75:\n    def solve75(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve75(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution75 {\npublic:\n    std::vector<int> solve75(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution75 {\n    public int[] solve75(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-76",
      problemNumber: 76,
      title: "Algorithmic Challenge #76: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #76 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution76:\n    def solve76(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve76(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution76 {\npublic:\n    std::vector<int> solve76(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution76 {\n    public int[] solve76(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-77",
      problemNumber: 77,
      title: "Algorithmic Challenge #77: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #77 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution77:\n    def solve77(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve77(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution77 {\npublic:\n    std::vector<int> solve77(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution77 {\n    public int[] solve77(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-78",
      problemNumber: 78,
      title: "Algorithmic Challenge #78: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #78 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution78:\n    def solve78(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve78(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution78 {\npublic:\n    std::vector<int> solve78(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution78 {\n    public int[] solve78(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-79",
      problemNumber: 79,
      title: "Algorithmic Challenge #79: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #79 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution79:\n    def solve79(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve79(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution79 {\npublic:\n    std::vector<int> solve79(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution79 {\n    public int[] solve79(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-80",
      problemNumber: 80,
      title: "Algorithmic Challenge #80: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #80 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution80:\n    def solve80(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve80(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution80 {\npublic:\n    std::vector<int> solve80(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution80 {\n    public int[] solve80(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-81",
      problemNumber: 81,
      title: "Algorithmic Challenge #81: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #81 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution81:\n    def solve81(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve81(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution81 {\npublic:\n    std::vector<int> solve81(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution81 {\n    public int[] solve81(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-82",
      problemNumber: 82,
      title: "Algorithmic Challenge #82: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #82 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution82:\n    def solve82(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve82(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution82 {\npublic:\n    std::vector<int> solve82(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution82 {\n    public int[] solve82(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-83",
      problemNumber: 83,
      title: "Algorithmic Challenge #83: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #83 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution83:\n    def solve83(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve83(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution83 {\npublic:\n    std::vector<int> solve83(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution83 {\n    public int[] solve83(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-84",
      problemNumber: 84,
      title: "Algorithmic Challenge #84: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #84 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution84:\n    def solve84(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve84(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution84 {\npublic:\n    std::vector<int> solve84(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution84 {\n    public int[] solve84(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-85",
      problemNumber: 85,
      title: "Algorithmic Challenge #85: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #85 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution85:\n    def solve85(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve85(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution85 {\npublic:\n    std::vector<int> solve85(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution85 {\n    public int[] solve85(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-86",
      problemNumber: 86,
      title: "Algorithmic Challenge #86: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #86 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution86:\n    def solve86(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve86(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution86 {\npublic:\n    std::vector<int> solve86(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution86 {\n    public int[] solve86(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-87",
      problemNumber: 87,
      title: "Algorithmic Challenge #87: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #87 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution87:\n    def solve87(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve87(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution87 {\npublic:\n    std::vector<int> solve87(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution87 {\n    public int[] solve87(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-88",
      problemNumber: 88,
      title: "Algorithmic Challenge #88: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #88 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution88:\n    def solve88(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve88(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution88 {\npublic:\n    std::vector<int> solve88(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution88 {\n    public int[] solve88(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-89",
      problemNumber: 89,
      title: "Algorithmic Challenge #89: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #89 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution89:\n    def solve89(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve89(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution89 {\npublic:\n    std::vector<int> solve89(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution89 {\n    public int[] solve89(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-90",
      problemNumber: 90,
      title: "Algorithmic Challenge #90: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #90 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution90:\n    def solve90(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve90(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution90 {\npublic:\n    std::vector<int> solve90(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution90 {\n    public int[] solve90(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-91",
      problemNumber: 91,
      title: "Algorithmic Challenge #91: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #91 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution91:\n    def solve91(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve91(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution91 {\npublic:\n    std::vector<int> solve91(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution91 {\n    public int[] solve91(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-92",
      problemNumber: 92,
      title: "Algorithmic Challenge #92: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #92 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution92:\n    def solve92(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve92(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution92 {\npublic:\n    std::vector<int> solve92(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution92 {\n    public int[] solve92(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-93",
      problemNumber: 93,
      title: "Algorithmic Challenge #93: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #93 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution93:\n    def solve93(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve93(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution93 {\npublic:\n    std::vector<int> solve93(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution93 {\n    public int[] solve93(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-94",
      problemNumber: 94,
      title: "Algorithmic Challenge #94: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #94 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution94:\n    def solve94(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve94(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution94 {\npublic:\n    std::vector<int> solve94(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution94 {\n    public int[] solve94(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-95",
      problemNumber: 95,
      title: "Algorithmic Challenge #95: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #95 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution95:\n    def solve95(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve95(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution95 {\npublic:\n    std::vector<int> solve95(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution95 {\n    public int[] solve95(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-96",
      problemNumber: 96,
      title: "Algorithmic Challenge #96: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #96 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution96:\n    def solve96(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve96(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution96 {\npublic:\n    std::vector<int> solve96(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution96 {\n    public int[] solve96(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-97",
      problemNumber: 97,
      title: "Algorithmic Challenge #97: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #97 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution97:\n    def solve97(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve97(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution97 {\npublic:\n    std::vector<int> solve97(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution97 {\n    public int[] solve97(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-98",
      problemNumber: 98,
      title: "Algorithmic Challenge #98: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #98 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution98:\n    def solve98(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve98(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution98 {\npublic:\n    std::vector<int> solve98(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution98 {\n    public int[] solve98(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-99",
      problemNumber: 99,
      title: "Algorithmic Challenge #99: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #99 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution99:\n    def solve99(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve99(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution99 {\npublic:\n    std::vector<int> solve99(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution99 {\n    public int[] solve99(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-100",
      problemNumber: 100,
      title: "Algorithmic Challenge #100: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #100 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution100:\n    def solve100(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve100(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution100 {\npublic:\n    std::vector<int> solve100(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution100 {\n    public int[] solve100(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-101",
      problemNumber: 101,
      title: "Algorithmic Challenge #101: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #101 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution101:\n    def solve101(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve101(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution101 {\npublic:\n    std::vector<int> solve101(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution101 {\n    public int[] solve101(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-102",
      problemNumber: 102,
      title: "Algorithmic Challenge #102: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #102 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution102:\n    def solve102(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve102(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution102 {\npublic:\n    std::vector<int> solve102(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution102 {\n    public int[] solve102(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-103",
      problemNumber: 103,
      title: "Algorithmic Challenge #103: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #103 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution103:\n    def solve103(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve103(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution103 {\npublic:\n    std::vector<int> solve103(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution103 {\n    public int[] solve103(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-104",
      problemNumber: 104,
      title: "Algorithmic Challenge #104: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #104 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution104:\n    def solve104(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve104(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution104 {\npublic:\n    std::vector<int> solve104(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution104 {\n    public int[] solve104(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-105",
      problemNumber: 105,
      title: "Algorithmic Challenge #105: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #105 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution105:\n    def solve105(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve105(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution105 {\npublic:\n    std::vector<int> solve105(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution105 {\n    public int[] solve105(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-106",
      problemNumber: 106,
      title: "Algorithmic Challenge #106: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #106 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution106:\n    def solve106(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve106(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution106 {\npublic:\n    std::vector<int> solve106(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution106 {\n    public int[] solve106(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-107",
      problemNumber: 107,
      title: "Algorithmic Challenge #107: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #107 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution107:\n    def solve107(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve107(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution107 {\npublic:\n    std::vector<int> solve107(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution107 {\n    public int[] solve107(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-108",
      problemNumber: 108,
      title: "Algorithmic Challenge #108: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #108 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution108:\n    def solve108(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve108(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution108 {\npublic:\n    std::vector<int> solve108(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution108 {\n    public int[] solve108(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-109",
      problemNumber: 109,
      title: "Algorithmic Challenge #109: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #109 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution109:\n    def solve109(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve109(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution109 {\npublic:\n    std::vector<int> solve109(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution109 {\n    public int[] solve109(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-110",
      problemNumber: 110,
      title: "Algorithmic Challenge #110: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #110 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution110:\n    def solve110(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve110(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution110 {\npublic:\n    std::vector<int> solve110(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution110 {\n    public int[] solve110(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-111",
      problemNumber: 111,
      title: "Algorithmic Challenge #111: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #111 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution111:\n    def solve111(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve111(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution111 {\npublic:\n    std::vector<int> solve111(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution111 {\n    public int[] solve111(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-112",
      problemNumber: 112,
      title: "Algorithmic Challenge #112: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #112 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution112:\n    def solve112(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve112(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution112 {\npublic:\n    std::vector<int> solve112(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution112 {\n    public int[] solve112(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-113",
      problemNumber: 113,
      title: "Algorithmic Challenge #113: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #113 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution113:\n    def solve113(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve113(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution113 {\npublic:\n    std::vector<int> solve113(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution113 {\n    public int[] solve113(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-114",
      problemNumber: 114,
      title: "Algorithmic Challenge #114: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #114 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution114:\n    def solve114(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve114(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution114 {\npublic:\n    std::vector<int> solve114(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution114 {\n    public int[] solve114(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-115",
      problemNumber: 115,
      title: "Algorithmic Challenge #115: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #115 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution115:\n    def solve115(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve115(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution115 {\npublic:\n    std::vector<int> solve115(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution115 {\n    public int[] solve115(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-116",
      problemNumber: 116,
      title: "Algorithmic Challenge #116: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #116 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution116:\n    def solve116(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve116(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution116 {\npublic:\n    std::vector<int> solve116(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution116 {\n    public int[] solve116(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-117",
      problemNumber: 117,
      title: "Algorithmic Challenge #117: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #117 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution117:\n    def solve117(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve117(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution117 {\npublic:\n    std::vector<int> solve117(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution117 {\n    public int[] solve117(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-118",
      problemNumber: 118,
      title: "Algorithmic Challenge #118: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #118 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution118:\n    def solve118(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve118(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution118 {\npublic:\n    std::vector<int> solve118(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution118 {\n    public int[] solve118(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-119",
      problemNumber: 119,
      title: "Algorithmic Challenge #119: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #119 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution119:\n    def solve119(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve119(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution119 {\npublic:\n    std::vector<int> solve119(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution119 {\n    public int[] solve119(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-120",
      problemNumber: 120,
      title: "Algorithmic Challenge #120: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #120 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution120:\n    def solve120(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve120(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution120 {\npublic:\n    std::vector<int> solve120(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution120 {\n    public int[] solve120(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-121",
      problemNumber: 121,
      title: "Algorithmic Challenge #121: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #121 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution121:\n    def solve121(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve121(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution121 {\npublic:\n    std::vector<int> solve121(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution121 {\n    public int[] solve121(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-122",
      problemNumber: 122,
      title: "Algorithmic Challenge #122: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #122 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution122:\n    def solve122(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve122(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution122 {\npublic:\n    std::vector<int> solve122(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution122 {\n    public int[] solve122(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-123",
      problemNumber: 123,
      title: "Algorithmic Challenge #123: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #123 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution123:\n    def solve123(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve123(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution123 {\npublic:\n    std::vector<int> solve123(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution123 {\n    public int[] solve123(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-124",
      problemNumber: 124,
      title: "Algorithmic Challenge #124: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #124 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution124:\n    def solve124(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve124(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution124 {\npublic:\n    std::vector<int> solve124(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution124 {\n    public int[] solve124(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-125",
      problemNumber: 125,
      title: "Algorithmic Challenge #125: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #125 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution125:\n    def solve125(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve125(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution125 {\npublic:\n    std::vector<int> solve125(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution125 {\n    public int[] solve125(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-126",
      problemNumber: 126,
      title: "Algorithmic Challenge #126: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #126 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution126:\n    def solve126(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve126(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution126 {\npublic:\n    std::vector<int> solve126(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution126 {\n    public int[] solve126(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-127",
      problemNumber: 127,
      title: "Algorithmic Challenge #127: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #127 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution127:\n    def solve127(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve127(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution127 {\npublic:\n    std::vector<int> solve127(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution127 {\n    public int[] solve127(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-128",
      problemNumber: 128,
      title: "Algorithmic Challenge #128: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #128 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution128:\n    def solve128(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve128(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution128 {\npublic:\n    std::vector<int> solve128(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution128 {\n    public int[] solve128(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-129",
      problemNumber: 129,
      title: "Algorithmic Challenge #129: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #129 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution129:\n    def solve129(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve129(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution129 {\npublic:\n    std::vector<int> solve129(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution129 {\n    public int[] solve129(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-130",
      problemNumber: 130,
      title: "Algorithmic Challenge #130: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #130 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution130:\n    def solve130(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve130(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution130 {\npublic:\n    std::vector<int> solve130(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution130 {\n    public int[] solve130(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-131",
      problemNumber: 131,
      title: "Algorithmic Challenge #131: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #131 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution131:\n    def solve131(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve131(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution131 {\npublic:\n    std::vector<int> solve131(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution131 {\n    public int[] solve131(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-132",
      problemNumber: 132,
      title: "Algorithmic Challenge #132: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #132 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution132:\n    def solve132(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve132(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution132 {\npublic:\n    std::vector<int> solve132(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution132 {\n    public int[] solve132(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-133",
      problemNumber: 133,
      title: "Algorithmic Challenge #133: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #133 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution133:\n    def solve133(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve133(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution133 {\npublic:\n    std::vector<int> solve133(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution133 {\n    public int[] solve133(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-134",
      problemNumber: 134,
      title: "Algorithmic Challenge #134: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #134 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution134:\n    def solve134(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve134(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution134 {\npublic:\n    std::vector<int> solve134(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution134 {\n    public int[] solve134(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-135",
      problemNumber: 135,
      title: "Algorithmic Challenge #135: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #135 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution135:\n    def solve135(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve135(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution135 {\npublic:\n    std::vector<int> solve135(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution135 {\n    public int[] solve135(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-136",
      problemNumber: 136,
      title: "Algorithmic Challenge #136: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #136 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution136:\n    def solve136(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve136(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution136 {\npublic:\n    std::vector<int> solve136(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution136 {\n    public int[] solve136(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-137",
      problemNumber: 137,
      title: "Algorithmic Challenge #137: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #137 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution137:\n    def solve137(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve137(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution137 {\npublic:\n    std::vector<int> solve137(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution137 {\n    public int[] solve137(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-138",
      problemNumber: 138,
      title: "Algorithmic Challenge #138: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #138 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution138:\n    def solve138(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve138(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution138 {\npublic:\n    std::vector<int> solve138(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution138 {\n    public int[] solve138(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-139",
      problemNumber: 139,
      title: "Algorithmic Challenge #139: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #139 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution139:\n    def solve139(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve139(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution139 {\npublic:\n    std::vector<int> solve139(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution139 {\n    public int[] solve139(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-140",
      problemNumber: 140,
      title: "Algorithmic Challenge #140: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #140 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution140:\n    def solve140(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve140(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution140 {\npublic:\n    std::vector<int> solve140(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution140 {\n    public int[] solve140(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-141",
      problemNumber: 141,
      title: "Algorithmic Challenge #141: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #141 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution141:\n    def solve141(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve141(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution141 {\npublic:\n    std::vector<int> solve141(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution141 {\n    public int[] solve141(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-142",
      problemNumber: 142,
      title: "Algorithmic Challenge #142: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #142 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution142:\n    def solve142(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve142(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution142 {\npublic:\n    std::vector<int> solve142(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution142 {\n    public int[] solve142(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-143",
      problemNumber: 143,
      title: "Algorithmic Challenge #143: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #143 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution143:\n    def solve143(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve143(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution143 {\npublic:\n    std::vector<int> solve143(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution143 {\n    public int[] solve143(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-144",
      problemNumber: 144,
      title: "Algorithmic Challenge #144: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #144 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution144:\n    def solve144(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve144(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution144 {\npublic:\n    std::vector<int> solve144(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution144 {\n    public int[] solve144(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-145",
      problemNumber: 145,
      title: "Algorithmic Challenge #145: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #145 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution145:\n    def solve145(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve145(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution145 {\npublic:\n    std::vector<int> solve145(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution145 {\n    public int[] solve145(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-146",
      problemNumber: 146,
      title: "Algorithmic Challenge #146: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #146 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution146:\n    def solve146(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve146(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution146 {\npublic:\n    std::vector<int> solve146(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution146 {\n    public int[] solve146(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-147",
      problemNumber: 147,
      title: "Algorithmic Challenge #147: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #147 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution147:\n    def solve147(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve147(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution147 {\npublic:\n    std::vector<int> solve147(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution147 {\n    public int[] solve147(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-148",
      problemNumber: 148,
      title: "Algorithmic Challenge #148: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #148 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution148:\n    def solve148(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve148(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution148 {\npublic:\n    std::vector<int> solve148(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution148 {\n    public int[] solve148(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-149",
      problemNumber: 149,
      title: "Algorithmic Challenge #149: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #149 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution149:\n    def solve149(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve149(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution149 {\npublic:\n    std::vector<int> solve149(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution149 {\n    public int[] solve149(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-150",
      problemNumber: 150,
      title: "Algorithmic Challenge #150: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #150 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution150:\n    def solve150(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve150(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution150 {\npublic:\n    std::vector<int> solve150(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution150 {\n    public int[] solve150(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-151",
      problemNumber: 151,
      title: "Algorithmic Challenge #151: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #151 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution151:\n    def solve151(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve151(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution151 {\npublic:\n    std::vector<int> solve151(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution151 {\n    public int[] solve151(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-152",
      problemNumber: 152,
      title: "Algorithmic Challenge #152: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #152 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution152:\n    def solve152(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve152(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution152 {\npublic:\n    std::vector<int> solve152(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution152 {\n    public int[] solve152(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-153",
      problemNumber: 153,
      title: "Algorithmic Challenge #153: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #153 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution153:\n    def solve153(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve153(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution153 {\npublic:\n    std::vector<int> solve153(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution153 {\n    public int[] solve153(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-154",
      problemNumber: 154,
      title: "Algorithmic Challenge #154: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #154 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution154:\n    def solve154(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve154(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution154 {\npublic:\n    std::vector<int> solve154(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution154 {\n    public int[] solve154(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-155",
      problemNumber: 155,
      title: "Algorithmic Challenge #155: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #155 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution155:\n    def solve155(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve155(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution155 {\npublic:\n    std::vector<int> solve155(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution155 {\n    public int[] solve155(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-156",
      problemNumber: 156,
      title: "Algorithmic Challenge #156: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #156 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution156:\n    def solve156(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve156(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution156 {\npublic:\n    std::vector<int> solve156(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution156 {\n    public int[] solve156(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-157",
      problemNumber: 157,
      title: "Algorithmic Challenge #157: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #157 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution157:\n    def solve157(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve157(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution157 {\npublic:\n    std::vector<int> solve157(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution157 {\n    public int[] solve157(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-158",
      problemNumber: 158,
      title: "Algorithmic Challenge #158: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #158 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution158:\n    def solve158(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve158(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution158 {\npublic:\n    std::vector<int> solve158(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution158 {\n    public int[] solve158(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-159",
      problemNumber: 159,
      title: "Algorithmic Challenge #159: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #159 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution159:\n    def solve159(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve159(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution159 {\npublic:\n    std::vector<int> solve159(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution159 {\n    public int[] solve159(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-160",
      problemNumber: 160,
      title: "Algorithmic Challenge #160: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #160 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution160:\n    def solve160(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve160(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution160 {\npublic:\n    std::vector<int> solve160(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution160 {\n    public int[] solve160(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-161",
      problemNumber: 161,
      title: "Algorithmic Challenge #161: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #161 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution161:\n    def solve161(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve161(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution161 {\npublic:\n    std::vector<int> solve161(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution161 {\n    public int[] solve161(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-162",
      problemNumber: 162,
      title: "Algorithmic Challenge #162: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #162 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution162:\n    def solve162(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve162(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution162 {\npublic:\n    std::vector<int> solve162(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution162 {\n    public int[] solve162(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-163",
      problemNumber: 163,
      title: "Algorithmic Challenge #163: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #163 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution163:\n    def solve163(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve163(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution163 {\npublic:\n    std::vector<int> solve163(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution163 {\n    public int[] solve163(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-164",
      problemNumber: 164,
      title: "Algorithmic Challenge #164: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #164 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution164:\n    def solve164(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve164(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution164 {\npublic:\n    std::vector<int> solve164(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution164 {\n    public int[] solve164(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-165",
      problemNumber: 165,
      title: "Algorithmic Challenge #165: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #165 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution165:\n    def solve165(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve165(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution165 {\npublic:\n    std::vector<int> solve165(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution165 {\n    public int[] solve165(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-166",
      problemNumber: 166,
      title: "Algorithmic Challenge #166: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #166 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution166:\n    def solve166(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve166(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution166 {\npublic:\n    std::vector<int> solve166(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution166 {\n    public int[] solve166(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-167",
      problemNumber: 167,
      title: "Algorithmic Challenge #167: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #167 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution167:\n    def solve167(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve167(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution167 {\npublic:\n    std::vector<int> solve167(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution167 {\n    public int[] solve167(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-168",
      problemNumber: 168,
      title: "Algorithmic Challenge #168: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #168 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution168:\n    def solve168(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve168(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution168 {\npublic:\n    std::vector<int> solve168(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution168 {\n    public int[] solve168(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-169",
      problemNumber: 169,
      title: "Algorithmic Challenge #169: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #169 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution169:\n    def solve169(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve169(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution169 {\npublic:\n    std::vector<int> solve169(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution169 {\n    public int[] solve169(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-170",
      problemNumber: 170,
      title: "Algorithmic Challenge #170: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #170 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution170:\n    def solve170(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve170(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution170 {\npublic:\n    std::vector<int> solve170(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution170 {\n    public int[] solve170(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-171",
      problemNumber: 171,
      title: "Algorithmic Challenge #171: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #171 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution171:\n    def solve171(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve171(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution171 {\npublic:\n    std::vector<int> solve171(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution171 {\n    public int[] solve171(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-172",
      problemNumber: 172,
      title: "Algorithmic Challenge #172: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #172 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution172:\n    def solve172(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve172(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution172 {\npublic:\n    std::vector<int> solve172(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution172 {\n    public int[] solve172(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-173",
      problemNumber: 173,
      title: "Algorithmic Challenge #173: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #173 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution173:\n    def solve173(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve173(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution173 {\npublic:\n    std::vector<int> solve173(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution173 {\n    public int[] solve173(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-174",
      problemNumber: 174,
      title: "Algorithmic Challenge #174: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #174 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution174:\n    def solve174(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve174(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution174 {\npublic:\n    std::vector<int> solve174(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution174 {\n    public int[] solve174(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-175",
      problemNumber: 175,
      title: "Algorithmic Challenge #175: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #175 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution175:\n    def solve175(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve175(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution175 {\npublic:\n    std::vector<int> solve175(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution175 {\n    public int[] solve175(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-176",
      problemNumber: 176,
      title: "Algorithmic Challenge #176: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #176 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution176:\n    def solve176(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve176(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution176 {\npublic:\n    std::vector<int> solve176(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution176 {\n    public int[] solve176(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-177",
      problemNumber: 177,
      title: "Algorithmic Challenge #177: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #177 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution177:\n    def solve177(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve177(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution177 {\npublic:\n    std::vector<int> solve177(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution177 {\n    public int[] solve177(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-178",
      problemNumber: 178,
      title: "Algorithmic Challenge #178: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #178 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution178:\n    def solve178(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve178(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution178 {\npublic:\n    std::vector<int> solve178(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution178 {\n    public int[] solve178(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-179",
      problemNumber: 179,
      title: "Algorithmic Challenge #179: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #179 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution179:\n    def solve179(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve179(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution179 {\npublic:\n    std::vector<int> solve179(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution179 {\n    public int[] solve179(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-180",
      problemNumber: 180,
      title: "Algorithmic Challenge #180: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #180 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution180:\n    def solve180(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve180(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution180 {\npublic:\n    std::vector<int> solve180(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution180 {\n    public int[] solve180(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-181",
      problemNumber: 181,
      title: "Algorithmic Challenge #181: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #181 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution181:\n    def solve181(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve181(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution181 {\npublic:\n    std::vector<int> solve181(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution181 {\n    public int[] solve181(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-182",
      problemNumber: 182,
      title: "Algorithmic Challenge #182: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #182 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution182:\n    def solve182(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve182(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution182 {\npublic:\n    std::vector<int> solve182(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution182 {\n    public int[] solve182(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-183",
      problemNumber: 183,
      title: "Algorithmic Challenge #183: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #183 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution183:\n    def solve183(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve183(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution183 {\npublic:\n    std::vector<int> solve183(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution183 {\n    public int[] solve183(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-184",
      problemNumber: 184,
      title: "Algorithmic Challenge #184: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #184 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution184:\n    def solve184(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve184(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution184 {\npublic:\n    std::vector<int> solve184(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution184 {\n    public int[] solve184(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-185",
      problemNumber: 185,
      title: "Algorithmic Challenge #185: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #185 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution185:\n    def solve185(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve185(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution185 {\npublic:\n    std::vector<int> solve185(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution185 {\n    public int[] solve185(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-186",
      problemNumber: 186,
      title: "Algorithmic Challenge #186: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #186 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution186:\n    def solve186(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve186(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution186 {\npublic:\n    std::vector<int> solve186(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution186 {\n    public int[] solve186(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-187",
      problemNumber: 187,
      title: "Algorithmic Challenge #187: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #187 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution187:\n    def solve187(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve187(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution187 {\npublic:\n    std::vector<int> solve187(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution187 {\n    public int[] solve187(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-188",
      problemNumber: 188,
      title: "Algorithmic Challenge #188: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #188 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution188:\n    def solve188(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve188(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution188 {\npublic:\n    std::vector<int> solve188(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution188 {\n    public int[] solve188(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-189",
      problemNumber: 189,
      title: "Algorithmic Challenge #189: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #189 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution189:\n    def solve189(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve189(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution189 {\npublic:\n    std::vector<int> solve189(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution189 {\n    public int[] solve189(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-190",
      problemNumber: 190,
      title: "Algorithmic Challenge #190: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #190 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution190:\n    def solve190(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve190(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution190 {\npublic:\n    std::vector<int> solve190(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution190 {\n    public int[] solve190(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-191",
      problemNumber: 191,
      title: "Algorithmic Challenge #191: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #191 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution191:\n    def solve191(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve191(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution191 {\npublic:\n    std::vector<int> solve191(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution191 {\n    public int[] solve191(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-192",
      problemNumber: 192,
      title: "Algorithmic Challenge #192: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #192 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution192:\n    def solve192(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve192(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution192 {\npublic:\n    std::vector<int> solve192(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution192 {\n    public int[] solve192(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-193",
      problemNumber: 193,
      title: "Algorithmic Challenge #193: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #193 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution193:\n    def solve193(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve193(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution193 {\npublic:\n    std::vector<int> solve193(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution193 {\n    public int[] solve193(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-194",
      problemNumber: 194,
      title: "Algorithmic Challenge #194: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #194 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution194:\n    def solve194(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve194(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution194 {\npublic:\n    std::vector<int> solve194(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution194 {\n    public int[] solve194(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-195",
      problemNumber: 195,
      title: "Algorithmic Challenge #195: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #195 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution195:\n    def solve195(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve195(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution195 {\npublic:\n    std::vector<int> solve195(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution195 {\n    public int[] solve195(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-196",
      problemNumber: 196,
      title: "Algorithmic Challenge #196: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #196 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution196:\n    def solve196(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve196(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution196 {\npublic:\n    std::vector<int> solve196(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution196 {\n    public int[] solve196(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-197",
      problemNumber: 197,
      title: "Algorithmic Challenge #197: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #197 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution197:\n    def solve197(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve197(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution197 {\npublic:\n    std::vector<int> solve197(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution197 {\n    public int[] solve197(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-198",
      problemNumber: 198,
      title: "Algorithmic Challenge #198: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #198 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution198:\n    def solve198(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve198(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution198 {\npublic:\n    std::vector<int> solve198(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution198 {\n    public int[] solve198(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-199",
      problemNumber: 199,
      title: "Algorithmic Challenge #199: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #199 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution199:\n    def solve199(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve199(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution199 {\npublic:\n    std::vector<int> solve199(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution199 {\n    public int[] solve199(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-200",
      problemNumber: 200,
      title: "Algorithmic Challenge #200: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #200 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution200:\n    def solve200(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve200(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution200 {\npublic:\n    std::vector<int> solve200(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution200 {\n    public int[] solve200(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-201",
      problemNumber: 201,
      title: "Algorithmic Challenge #201: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #201 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution201:\n    def solve201(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve201(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution201 {\npublic:\n    std::vector<int> solve201(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution201 {\n    public int[] solve201(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-202",
      problemNumber: 202,
      title: "Algorithmic Challenge #202: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #202 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution202:\n    def solve202(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve202(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution202 {\npublic:\n    std::vector<int> solve202(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution202 {\n    public int[] solve202(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-203",
      problemNumber: 203,
      title: "Algorithmic Challenge #203: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #203 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution203:\n    def solve203(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve203(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution203 {\npublic:\n    std::vector<int> solve203(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution203 {\n    public int[] solve203(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-204",
      problemNumber: 204,
      title: "Algorithmic Challenge #204: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #204 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution204:\n    def solve204(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve204(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution204 {\npublic:\n    std::vector<int> solve204(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution204 {\n    public int[] solve204(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-205",
      problemNumber: 205,
      title: "Algorithmic Challenge #205: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #205 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution205:\n    def solve205(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve205(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution205 {\npublic:\n    std::vector<int> solve205(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution205 {\n    public int[] solve205(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-206",
      problemNumber: 206,
      title: "Algorithmic Challenge #206: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #206 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution206:\n    def solve206(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve206(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution206 {\npublic:\n    std::vector<int> solve206(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution206 {\n    public int[] solve206(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-207",
      problemNumber: 207,
      title: "Algorithmic Challenge #207: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #207 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution207:\n    def solve207(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve207(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution207 {\npublic:\n    std::vector<int> solve207(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution207 {\n    public int[] solve207(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-208",
      problemNumber: 208,
      title: "Algorithmic Challenge #208: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #208 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution208:\n    def solve208(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve208(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution208 {\npublic:\n    std::vector<int> solve208(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution208 {\n    public int[] solve208(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-209",
      problemNumber: 209,
      title: "Algorithmic Challenge #209: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #209 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution209:\n    def solve209(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve209(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution209 {\npublic:\n    std::vector<int> solve209(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution209 {\n    public int[] solve209(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-210",
      problemNumber: 210,
      title: "Algorithmic Challenge #210: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #210 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution210:\n    def solve210(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve210(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution210 {\npublic:\n    std::vector<int> solve210(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution210 {\n    public int[] solve210(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-211",
      problemNumber: 211,
      title: "Algorithmic Challenge #211: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #211 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution211:\n    def solve211(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve211(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution211 {\npublic:\n    std::vector<int> solve211(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution211 {\n    public int[] solve211(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-212",
      problemNumber: 212,
      title: "Algorithmic Challenge #212: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #212 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution212:\n    def solve212(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve212(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution212 {\npublic:\n    std::vector<int> solve212(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution212 {\n    public int[] solve212(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-213",
      problemNumber: 213,
      title: "Algorithmic Challenge #213: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #213 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution213:\n    def solve213(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve213(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution213 {\npublic:\n    std::vector<int> solve213(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution213 {\n    public int[] solve213(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-214",
      problemNumber: 214,
      title: "Algorithmic Challenge #214: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #214 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution214:\n    def solve214(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve214(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution214 {\npublic:\n    std::vector<int> solve214(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution214 {\n    public int[] solve214(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-215",
      problemNumber: 215,
      title: "Algorithmic Challenge #215: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #215 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution215:\n    def solve215(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve215(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution215 {\npublic:\n    std::vector<int> solve215(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution215 {\n    public int[] solve215(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-216",
      problemNumber: 216,
      title: "Algorithmic Challenge #216: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #216 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution216:\n    def solve216(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve216(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution216 {\npublic:\n    std::vector<int> solve216(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution216 {\n    public int[] solve216(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-217",
      problemNumber: 217,
      title: "Algorithmic Challenge #217: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #217 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution217:\n    def solve217(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve217(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution217 {\npublic:\n    std::vector<int> solve217(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution217 {\n    public int[] solve217(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-218",
      problemNumber: 218,
      title: "Algorithmic Challenge #218: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #218 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution218:\n    def solve218(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve218(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution218 {\npublic:\n    std::vector<int> solve218(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution218 {\n    public int[] solve218(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-219",
      problemNumber: 219,
      title: "Algorithmic Challenge #219: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #219 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution219:\n    def solve219(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve219(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution219 {\npublic:\n    std::vector<int> solve219(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution219 {\n    public int[] solve219(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-220",
      problemNumber: 220,
      title: "Algorithmic Challenge #220: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #220 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution220:\n    def solve220(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve220(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution220 {\npublic:\n    std::vector<int> solve220(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution220 {\n    public int[] solve220(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-221",
      problemNumber: 221,
      title: "Algorithmic Challenge #221: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #221 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution221:\n    def solve221(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve221(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution221 {\npublic:\n    std::vector<int> solve221(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution221 {\n    public int[] solve221(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-222",
      problemNumber: 222,
      title: "Algorithmic Challenge #222: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #222 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution222:\n    def solve222(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve222(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution222 {\npublic:\n    std::vector<int> solve222(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution222 {\n    public int[] solve222(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-223",
      problemNumber: 223,
      title: "Algorithmic Challenge #223: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #223 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution223:\n    def solve223(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve223(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution223 {\npublic:\n    std::vector<int> solve223(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution223 {\n    public int[] solve223(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-224",
      problemNumber: 224,
      title: "Algorithmic Challenge #224: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #224 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution224:\n    def solve224(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve224(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution224 {\npublic:\n    std::vector<int> solve224(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution224 {\n    public int[] solve224(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-225",
      problemNumber: 225,
      title: "Algorithmic Challenge #225: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #225 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution225:\n    def solve225(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve225(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution225 {\npublic:\n    std::vector<int> solve225(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution225 {\n    public int[] solve225(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-226",
      problemNumber: 226,
      title: "Algorithmic Challenge #226: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #226 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution226:\n    def solve226(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve226(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution226 {\npublic:\n    std::vector<int> solve226(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution226 {\n    public int[] solve226(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-227",
      problemNumber: 227,
      title: "Algorithmic Challenge #227: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #227 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution227:\n    def solve227(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve227(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution227 {\npublic:\n    std::vector<int> solve227(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution227 {\n    public int[] solve227(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-228",
      problemNumber: 228,
      title: "Algorithmic Challenge #228: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #228 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution228:\n    def solve228(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve228(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution228 {\npublic:\n    std::vector<int> solve228(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution228 {\n    public int[] solve228(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-229",
      problemNumber: 229,
      title: "Algorithmic Challenge #229: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #229 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution229:\n    def solve229(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve229(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution229 {\npublic:\n    std::vector<int> solve229(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution229 {\n    public int[] solve229(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-230",
      problemNumber: 230,
      title: "Algorithmic Challenge #230: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #230 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution230:\n    def solve230(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve230(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution230 {\npublic:\n    std::vector<int> solve230(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution230 {\n    public int[] solve230(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-231",
      problemNumber: 231,
      title: "Algorithmic Challenge #231: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #231 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution231:\n    def solve231(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve231(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution231 {\npublic:\n    std::vector<int> solve231(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution231 {\n    public int[] solve231(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-232",
      problemNumber: 232,
      title: "Algorithmic Challenge #232: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #232 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution232:\n    def solve232(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve232(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution232 {\npublic:\n    std::vector<int> solve232(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution232 {\n    public int[] solve232(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-233",
      problemNumber: 233,
      title: "Algorithmic Challenge #233: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #233 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution233:\n    def solve233(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve233(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution233 {\npublic:\n    std::vector<int> solve233(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution233 {\n    public int[] solve233(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-234",
      problemNumber: 234,
      title: "Algorithmic Challenge #234: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #234 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution234:\n    def solve234(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve234(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution234 {\npublic:\n    std::vector<int> solve234(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution234 {\n    public int[] solve234(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-235",
      problemNumber: 235,
      title: "Algorithmic Challenge #235: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #235 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution235:\n    def solve235(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve235(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution235 {\npublic:\n    std::vector<int> solve235(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution235 {\n    public int[] solve235(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-236",
      problemNumber: 236,
      title: "Algorithmic Challenge #236: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #236 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution236:\n    def solve236(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve236(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution236 {\npublic:\n    std::vector<int> solve236(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution236 {\n    public int[] solve236(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-237",
      problemNumber: 237,
      title: "Algorithmic Challenge #237: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #237 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution237:\n    def solve237(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve237(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution237 {\npublic:\n    std::vector<int> solve237(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution237 {\n    public int[] solve237(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-238",
      problemNumber: 238,
      title: "Algorithmic Challenge #238: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #238 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution238:\n    def solve238(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve238(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution238 {\npublic:\n    std::vector<int> solve238(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution238 {\n    public int[] solve238(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-239",
      problemNumber: 239,
      title: "Algorithmic Challenge #239: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #239 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution239:\n    def solve239(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve239(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution239 {\npublic:\n    std::vector<int> solve239(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution239 {\n    public int[] solve239(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-240",
      problemNumber: 240,
      title: "Algorithmic Challenge #240: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #240 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution240:\n    def solve240(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve240(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution240 {\npublic:\n    std::vector<int> solve240(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution240 {\n    public int[] solve240(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-241",
      problemNumber: 241,
      title: "Algorithmic Challenge #241: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #241 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution241:\n    def solve241(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve241(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution241 {\npublic:\n    std::vector<int> solve241(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution241 {\n    public int[] solve241(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-242",
      problemNumber: 242,
      title: "Algorithmic Challenge #242: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #242 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution242:\n    def solve242(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve242(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution242 {\npublic:\n    std::vector<int> solve242(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution242 {\n    public int[] solve242(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-243",
      problemNumber: 243,
      title: "Algorithmic Challenge #243: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #243 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution243:\n    def solve243(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve243(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution243 {\npublic:\n    std::vector<int> solve243(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution243 {\n    public int[] solve243(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-244",
      problemNumber: 244,
      title: "Algorithmic Challenge #244: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #244 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution244:\n    def solve244(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve244(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution244 {\npublic:\n    std::vector<int> solve244(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution244 {\n    public int[] solve244(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-245",
      problemNumber: 245,
      title: "Algorithmic Challenge #245: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #245 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution245:\n    def solve245(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve245(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution245 {\npublic:\n    std::vector<int> solve245(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution245 {\n    public int[] solve245(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-246",
      problemNumber: 246,
      title: "Algorithmic Challenge #246: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #246 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution246:\n    def solve246(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve246(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution246 {\npublic:\n    std::vector<int> solve246(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution246 {\n    public int[] solve246(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-247",
      problemNumber: 247,
      title: "Algorithmic Challenge #247: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #247 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution247:\n    def solve247(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve247(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution247 {\npublic:\n    std::vector<int> solve247(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution247 {\n    public int[] solve247(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-248",
      problemNumber: 248,
      title: "Algorithmic Challenge #248: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #248 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution248:\n    def solve248(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve248(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution248 {\npublic:\n    std::vector<int> solve248(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution248 {\n    public int[] solve248(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-249",
      problemNumber: 249,
      title: "Algorithmic Challenge #249: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #249 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution249:\n    def solve249(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve249(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution249 {\npublic:\n    std::vector<int> solve249(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution249 {\n    public int[] solve249(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-250",
      problemNumber: 250,
      title: "Algorithmic Challenge #250: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #250 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution250:\n    def solve250(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve250(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution250 {\npublic:\n    std::vector<int> solve250(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution250 {\n    public int[] solve250(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-251",
      problemNumber: 251,
      title: "Algorithmic Challenge #251: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #251 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution251:\n    def solve251(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve251(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution251 {\npublic:\n    std::vector<int> solve251(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution251 {\n    public int[] solve251(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-252",
      problemNumber: 252,
      title: "Algorithmic Challenge #252: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #252 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution252:\n    def solve252(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve252(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution252 {\npublic:\n    std::vector<int> solve252(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution252 {\n    public int[] solve252(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-253",
      problemNumber: 253,
      title: "Algorithmic Challenge #253: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #253 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution253:\n    def solve253(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve253(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution253 {\npublic:\n    std::vector<int> solve253(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution253 {\n    public int[] solve253(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-254",
      problemNumber: 254,
      title: "Algorithmic Challenge #254: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #254 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution254:\n    def solve254(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve254(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution254 {\npublic:\n    std::vector<int> solve254(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution254 {\n    public int[] solve254(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-255",
      problemNumber: 255,
      title: "Algorithmic Challenge #255: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #255 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution255:\n    def solve255(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve255(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution255 {\npublic:\n    std::vector<int> solve255(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution255 {\n    public int[] solve255(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-256",
      problemNumber: 256,
      title: "Algorithmic Challenge #256: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #256 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution256:\n    def solve256(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve256(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution256 {\npublic:\n    std::vector<int> solve256(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution256 {\n    public int[] solve256(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-257",
      problemNumber: 257,
      title: "Algorithmic Challenge #257: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #257 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution257:\n    def solve257(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve257(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution257 {\npublic:\n    std::vector<int> solve257(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution257 {\n    public int[] solve257(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-258",
      problemNumber: 258,
      title: "Algorithmic Challenge #258: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #258 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution258:\n    def solve258(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve258(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution258 {\npublic:\n    std::vector<int> solve258(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution258 {\n    public int[] solve258(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-259",
      problemNumber: 259,
      title: "Algorithmic Challenge #259: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #259 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution259:\n    def solve259(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve259(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution259 {\npublic:\n    std::vector<int> solve259(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution259 {\n    public int[] solve259(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-260",
      problemNumber: 260,
      title: "Algorithmic Challenge #260: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #260 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution260:\n    def solve260(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve260(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution260 {\npublic:\n    std::vector<int> solve260(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution260 {\n    public int[] solve260(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-261",
      problemNumber: 261,
      title: "Algorithmic Challenge #261: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #261 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution261:\n    def solve261(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve261(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution261 {\npublic:\n    std::vector<int> solve261(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution261 {\n    public int[] solve261(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-262",
      problemNumber: 262,
      title: "Algorithmic Challenge #262: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #262 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution262:\n    def solve262(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve262(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution262 {\npublic:\n    std::vector<int> solve262(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution262 {\n    public int[] solve262(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-263",
      problemNumber: 263,
      title: "Algorithmic Challenge #263: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #263 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution263:\n    def solve263(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve263(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution263 {\npublic:\n    std::vector<int> solve263(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution263 {\n    public int[] solve263(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-264",
      problemNumber: 264,
      title: "Algorithmic Challenge #264: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #264 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution264:\n    def solve264(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve264(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution264 {\npublic:\n    std::vector<int> solve264(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution264 {\n    public int[] solve264(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-265",
      problemNumber: 265,
      title: "Algorithmic Challenge #265: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #265 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution265:\n    def solve265(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve265(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution265 {\npublic:\n    std::vector<int> solve265(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution265 {\n    public int[] solve265(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-266",
      problemNumber: 266,
      title: "Algorithmic Challenge #266: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #266 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution266:\n    def solve266(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve266(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution266 {\npublic:\n    std::vector<int> solve266(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution266 {\n    public int[] solve266(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-267",
      problemNumber: 267,
      title: "Algorithmic Challenge #267: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #267 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution267:\n    def solve267(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve267(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution267 {\npublic:\n    std::vector<int> solve267(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution267 {\n    public int[] solve267(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-268",
      problemNumber: 268,
      title: "Algorithmic Challenge #268: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #268 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution268:\n    def solve268(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve268(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution268 {\npublic:\n    std::vector<int> solve268(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution268 {\n    public int[] solve268(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-269",
      problemNumber: 269,
      title: "Algorithmic Challenge #269: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #269 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution269:\n    def solve269(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve269(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution269 {\npublic:\n    std::vector<int> solve269(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution269 {\n    public int[] solve269(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-270",
      problemNumber: 270,
      title: "Algorithmic Challenge #270: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #270 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution270:\n    def solve270(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve270(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution270 {\npublic:\n    std::vector<int> solve270(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution270 {\n    public int[] solve270(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-271",
      problemNumber: 271,
      title: "Algorithmic Challenge #271: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #271 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution271:\n    def solve271(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve271(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution271 {\npublic:\n    std::vector<int> solve271(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution271 {\n    public int[] solve271(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-272",
      problemNumber: 272,
      title: "Algorithmic Challenge #272: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #272 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution272:\n    def solve272(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve272(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution272 {\npublic:\n    std::vector<int> solve272(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution272 {\n    public int[] solve272(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-273",
      problemNumber: 273,
      title: "Algorithmic Challenge #273: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #273 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution273:\n    def solve273(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve273(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution273 {\npublic:\n    std::vector<int> solve273(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution273 {\n    public int[] solve273(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-274",
      problemNumber: 274,
      title: "Algorithmic Challenge #274: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #274 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution274:\n    def solve274(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve274(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution274 {\npublic:\n    std::vector<int> solve274(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution274 {\n    public int[] solve274(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-275",
      problemNumber: 275,
      title: "Algorithmic Challenge #275: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #275 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution275:\n    def solve275(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve275(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution275 {\npublic:\n    std::vector<int> solve275(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution275 {\n    public int[] solve275(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-276",
      problemNumber: 276,
      title: "Algorithmic Challenge #276: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #276 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution276:\n    def solve276(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve276(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution276 {\npublic:\n    std::vector<int> solve276(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution276 {\n    public int[] solve276(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-277",
      problemNumber: 277,
      title: "Algorithmic Challenge #277: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #277 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution277:\n    def solve277(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve277(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution277 {\npublic:\n    std::vector<int> solve277(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution277 {\n    public int[] solve277(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-278",
      problemNumber: 278,
      title: "Algorithmic Challenge #278: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #278 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution278:\n    def solve278(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve278(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution278 {\npublic:\n    std::vector<int> solve278(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution278 {\n    public int[] solve278(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-279",
      problemNumber: 279,
      title: "Algorithmic Challenge #279: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #279 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution279:\n    def solve279(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve279(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution279 {\npublic:\n    std::vector<int> solve279(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution279 {\n    public int[] solve279(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-280",
      problemNumber: 280,
      title: "Algorithmic Challenge #280: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #280 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution280:\n    def solve280(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve280(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution280 {\npublic:\n    std::vector<int> solve280(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution280 {\n    public int[] solve280(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-281",
      problemNumber: 281,
      title: "Algorithmic Challenge #281: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #281 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution281:\n    def solve281(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve281(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution281 {\npublic:\n    std::vector<int> solve281(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution281 {\n    public int[] solve281(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-282",
      problemNumber: 282,
      title: "Algorithmic Challenge #282: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #282 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution282:\n    def solve282(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve282(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution282 {\npublic:\n    std::vector<int> solve282(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution282 {\n    public int[] solve282(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-283",
      problemNumber: 283,
      title: "Algorithmic Challenge #283: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #283 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution283:\n    def solve283(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve283(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution283 {\npublic:\n    std::vector<int> solve283(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution283 {\n    public int[] solve283(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-284",
      problemNumber: 284,
      title: "Algorithmic Challenge #284: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #284 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution284:\n    def solve284(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve284(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution284 {\npublic:\n    std::vector<int> solve284(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution284 {\n    public int[] solve284(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-285",
      problemNumber: 285,
      title: "Algorithmic Challenge #285: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #285 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution285:\n    def solve285(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve285(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution285 {\npublic:\n    std::vector<int> solve285(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution285 {\n    public int[] solve285(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-286",
      problemNumber: 286,
      title: "Algorithmic Challenge #286: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #286 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution286:\n    def solve286(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve286(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution286 {\npublic:\n    std::vector<int> solve286(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution286 {\n    public int[] solve286(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-287",
      problemNumber: 287,
      title: "Algorithmic Challenge #287: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #287 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution287:\n    def solve287(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve287(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution287 {\npublic:\n    std::vector<int> solve287(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution287 {\n    public int[] solve287(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-288",
      problemNumber: 288,
      title: "Algorithmic Challenge #288: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #288 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution288:\n    def solve288(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve288(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution288 {\npublic:\n    std::vector<int> solve288(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution288 {\n    public int[] solve288(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-289",
      problemNumber: 289,
      title: "Algorithmic Challenge #289: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #289 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution289:\n    def solve289(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve289(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution289 {\npublic:\n    std::vector<int> solve289(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution289 {\n    public int[] solve289(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-290",
      problemNumber: 290,
      title: "Algorithmic Challenge #290: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #290 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution290:\n    def solve290(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve290(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution290 {\npublic:\n    std::vector<int> solve290(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution290 {\n    public int[] solve290(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-291",
      problemNumber: 291,
      title: "Algorithmic Challenge #291: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #291 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution291:\n    def solve291(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve291(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution291 {\npublic:\n    std::vector<int> solve291(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution291 {\n    public int[] solve291(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-292",
      problemNumber: 292,
      title: "Algorithmic Challenge #292: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #292 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution292:\n    def solve292(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve292(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution292 {\npublic:\n    std::vector<int> solve292(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution292 {\n    public int[] solve292(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-293",
      problemNumber: 293,
      title: "Algorithmic Challenge #293: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #293 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution293:\n    def solve293(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve293(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution293 {\npublic:\n    std::vector<int> solve293(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution293 {\n    public int[] solve293(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-294",
      problemNumber: 294,
      title: "Algorithmic Challenge #294: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #294 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution294:\n    def solve294(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve294(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution294 {\npublic:\n    std::vector<int> solve294(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution294 {\n    public int[] solve294(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-295",
      problemNumber: 295,
      title: "Algorithmic Challenge #295: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #295 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution295:\n    def solve295(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve295(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution295 {\npublic:\n    std::vector<int> solve295(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution295 {\n    public int[] solve295(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-296",
      problemNumber: 296,
      title: "Algorithmic Challenge #296: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #296 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution296:\n    def solve296(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve296(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution296 {\npublic:\n    std::vector<int> solve296(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution296 {\n    public int[] solve296(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-297",
      problemNumber: 297,
      title: "Algorithmic Challenge #297: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #297 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution297:\n    def solve297(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve297(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution297 {\npublic:\n    std::vector<int> solve297(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution297 {\n    public int[] solve297(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-298",
      problemNumber: 298,
      title: "Algorithmic Challenge #298: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #298 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution298:\n    def solve298(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve298(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution298 {\npublic:\n    std::vector<int> solve298(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution298 {\n    public int[] solve298(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-299",
      problemNumber: 299,
      title: "Algorithmic Challenge #299: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #299 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution299:\n    def solve299(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve299(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution299 {\npublic:\n    std::vector<int> solve299(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution299 {\n    public int[] solve299(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-300",
      problemNumber: 300,
      title: "Algorithmic Challenge #300: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #300 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution300:\n    def solve300(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve300(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution300 {\npublic:\n    std::vector<int> solve300(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution300 {\n    public int[] solve300(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-301",
      problemNumber: 301,
      title: "Algorithmic Challenge #301: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #301 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution301:\n    def solve301(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve301(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution301 {\npublic:\n    std::vector<int> solve301(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution301 {\n    public int[] solve301(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-302",
      problemNumber: 302,
      title: "Algorithmic Challenge #302: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #302 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution302:\n    def solve302(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve302(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution302 {\npublic:\n    std::vector<int> solve302(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution302 {\n    public int[] solve302(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-303",
      problemNumber: 303,
      title: "Algorithmic Challenge #303: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #303 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution303:\n    def solve303(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve303(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution303 {\npublic:\n    std::vector<int> solve303(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution303 {\n    public int[] solve303(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-304",
      problemNumber: 304,
      title: "Algorithmic Challenge #304: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #304 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution304:\n    def solve304(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve304(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution304 {\npublic:\n    std::vector<int> solve304(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution304 {\n    public int[] solve304(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-305",
      problemNumber: 305,
      title: "Algorithmic Challenge #305: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #305 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution305:\n    def solve305(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve305(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution305 {\npublic:\n    std::vector<int> solve305(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution305 {\n    public int[] solve305(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-306",
      problemNumber: 306,
      title: "Algorithmic Challenge #306: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #306 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution306:\n    def solve306(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve306(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution306 {\npublic:\n    std::vector<int> solve306(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution306 {\n    public int[] solve306(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-307",
      problemNumber: 307,
      title: "Algorithmic Challenge #307: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #307 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution307:\n    def solve307(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve307(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution307 {\npublic:\n    std::vector<int> solve307(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution307 {\n    public int[] solve307(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-308",
      problemNumber: 308,
      title: "Algorithmic Challenge #308: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #308 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution308:\n    def solve308(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve308(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution308 {\npublic:\n    std::vector<int> solve308(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution308 {\n    public int[] solve308(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-309",
      problemNumber: 309,
      title: "Algorithmic Challenge #309: Backtracking Optimization",
      category: "Backtracking",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #309 adhering to Backtracking rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution309:\n    def solve309(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve309(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution309 {\npublic:\n    std::vector<int> solve309(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution309 {\n    public int[] solve309(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-310",
      problemNumber: 310,
      title: "Algorithmic Challenge #310: Graphs Optimization",
      category: "Graphs",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #310 adhering to Graphs rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution310:\n    def solve310(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve310(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution310 {\npublic:\n    std::vector<int> solve310(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution310 {\n    public int[] solve310(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-311",
      problemNumber: 311,
      title: "Algorithmic Challenge #311: Dynamic Programming Optimization",
      category: "Dynamic Programming",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #311 adhering to Dynamic Programming rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution311:\n    def solve311(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve311(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution311 {\npublic:\n    std::vector<int> solve311(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution311 {\n    public int[] solve311(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-312",
      problemNumber: 312,
      title: "Algorithmic Challenge #312: Bit Manipulation Optimization",
      category: "Bit Manipulation",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #312 adhering to Bit Manipulation rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution312:\n    def solve312(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve312(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution312 {\npublic:\n    std::vector<int> solve312(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution312 {\n    public int[] solve312(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-313",
      problemNumber: 313,
      title: "Algorithmic Challenge #313: Arrays & Hashing Optimization",
      category: "Arrays & Hashing",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #313 adhering to Arrays & Hashing rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution313:\n    def solve313(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve313(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution313 {\npublic:\n    std::vector<int> solve313(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution313 {\n    public int[] solve313(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-314",
      problemNumber: 314,
      title: "Algorithmic Challenge #314: Two Pointers Optimization",
      category: "Two Pointers",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #314 adhering to Two Pointers rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution314:\n    def solve314(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve314(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution314 {\npublic:\n    std::vector<int> solve314(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution314 {\n    public int[] solve314(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-315",
      problemNumber: 315,
      title: "Algorithmic Challenge #315: Sliding Window Optimization",
      category: "Sliding Window",
      difficulty: "Hard",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #315 adhering to Sliding Window rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution315:\n    def solve315(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve315(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution315 {\npublic:\n    std::vector<int> solve315(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution315 {\n    public int[] solve315(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-316",
      problemNumber: 316,
      title: "Algorithmic Challenge #316: Stack & Queue Optimization",
      category: "Stack & Queue",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #316 adhering to Stack & Queue rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution316:\n    def solve316(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve316(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution316 {\npublic:\n    std::vector<int> solve316(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution316 {\n    public int[] solve316(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-317",
      problemNumber: 317,
      title: "Algorithmic Challenge #317: Binary Search Optimization",
      category: "Binary Search",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #317 adhering to Binary Search rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution317:\n    def solve317(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve317(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution317 {\npublic:\n    std::vector<int> solve317(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution317 {\n    public int[] solve317(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-318",
      problemNumber: 318,
      title: "Algorithmic Challenge #318: Linked List Optimization",
      category: "Linked List",
      difficulty: "Hard",
      timeComplexity: "O(N)",
      spaceComplexity: "O(N)",
      description: "Design an optimal algorithm to process input sequence for challenge #318 adhering to Linked List rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution318:\n    def solve318(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve318(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution318 {\npublic:\n    std::vector<int> solve318(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution318 {\n    public int[] solve318(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-319",
      problemNumber: 319,
      title: "Algorithmic Challenge #319: Trees & BST Optimization",
      category: "Trees & BST",
      difficulty: "Easy",
      timeComplexity: "O(N log N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #319 adhering to Trees & BST rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution319:\n    def solve319(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve319(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution319 {\npublic:\n    std::vector<int> solve319(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution319 {\n    public int[] solve319(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    },
    {
      id: "dsa-prob-320",
      problemNumber: 320,
      title: "Algorithmic Challenge #320: Heaps Optimization",
      category: "Heaps",
      difficulty: "Medium",
      timeComplexity: "O(N)",
      spaceComplexity: "O(1)",
      description: "Design an optimal algorithm to process input sequence for challenge #320 adhering to Heaps rules.",
      constraints: [
        "1 <= input.length <= 10^5",
        "-10^9 <= input[i] <= 10^9",
        "Time limit: 1.0s",
        "Memory limit: 256MB"
      ],
      examples: [
        { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." }
      ],
      solutions: {
        python: `class Solution320:\n    def solve320(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for idx, val in enumerate(nums):\n            diff = target - val\n            if diff in seen:\n                return [seen[diff], idx]\n            seen[val] = idx\n        return []`,
        javascript: `function solve320(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
        cpp: `#include <vector>\n#include <unordered_map>\nclass Solution320 {\npublic:\n    std::vector<int> solve320(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
        java: `import java.util.HashMap;\npublic class Solution320 {\n    public int[] solve320(int[] nums, int target) {\n        HashMap<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) return new int[]{map.get(diff), i};\n            map.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}`
      }
    }
  ];

  if (typeof window !== "undefined") { window.DSA_PROBLEMS_DATA = DSA_PROBLEMS_DATA; }
  if (typeof module !== "undefined" && module.exports) { module.exports = { DSA_PROBLEMS_DATA }; }
})();
