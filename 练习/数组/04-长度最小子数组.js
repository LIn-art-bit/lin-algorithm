/**
 * LeetCode 209. 长度最小的子数组
 * 
 * 给定一个含有 n 个正整数的数组和一个正整数 target，
 * 找出该数组中满足其和 ≥ target 的长度最小的连续子数组，并返回其长度。
 * 如果不存在符合条件的子数组，返回 0。
 * 
 * 示例 1:
 * 输入：target = 7, nums = [2,3,1,2,4,3]
 * 输出：2
 * 解释：子数组 [4,3] 是该条件下的长度最小的子数组。
 * 
 * 示例 2:
 * 输入：target = 4, nums = [1,4,4]
 * 输出：1
 * 
 * 示例 3:
 * 输入：target = 11, nums = [1,1,1,1,1,1,1,1]
 * 输出：0
 * 
 * 提示：
 * - 1 <= target <= 10^9
 * - 1 <= nums.length <= 10^5
 * - 1 <= nums[i] <= 10^5
 * 
 * 进阶：如果你已经实现 O(n) 时间复杂度的解法, 请尝试设计一个 O(n log(n)) 时间复杂度的解法。
 */

/**
 * 方法一：暴力法 - O(n²)
 * 
 * 🔨 暴力法思路：
 * - 枚举所有可能的连续子数组
 * - 检查每个子数组的和是否 >= target
 * - 记录满足条件的最小长度
 * 
 * 💭 形象理解：
 * - 就像试遍所有可能的球员组合
 * - 从每个位置开始，逐个加人，直到总分够
 * - 简单直接，但效率低下
 * 
 * @param {number} target - 目标和
 * @param {number[]} nums - 正整数数组
 * @return {number} - 最小长度，不存在返回0
 */
function minSubArrayLenBrute(target, nums) {
    // TODO: 请在这里实现暴力法
    // 
    // 💡 思路提示：
    // 1. 外层循环：枚举起始位置 i
    // 2. 内层循环：从 i 开始向右扩展到 j
    // 3. 累加 nums[i] 到 nums[j] 的和
    // 4. 当和 >= target 时，更新最小长度并break
    // 5. 返回最小长度（如果未找到返回0）
    
    // 外层循环：起始位置
    
    // 内层循环：结束位置
    
    // 累加和判断
    
    // 返回结果
}

/**
 * 方法二：滑动窗口法 - O(n) 🌟推荐解法！
 * 
 * 🪟 滑动窗口思路：
 * - 维护一个窗口 [left, right]，窗口内元素和为 sum
 * - right 指针不断右移扩展窗口，增加 sum
 * - 当 sum >= target 时，尝试收缩左边界寻找最小窗口
 * - left 指针右移收缩窗口，减少 sum
 * 
 * 🎯 核心洞察：
 * - 右指针扩展：寻找可行解
 * - 左指针收缩：优化可行解
 * - 每个元素最多被访问2次（进窗口1次，出窗口1次）
 * 
 * @param {number} target - 目标和
 * @param {number[]} nums - 正整数数组
 * @return {number} - 最小长度，不存在返回0
 */
function minSubArrayLenSlidingWindow(target, nums) {
   let left = 0;
   let right = 0
   let sum = 0;
   let minLength = Infinity;
   while(right <= nums.length - 1) {
    sum += nums[right];
    while(sum >= target) {
        minLength = Math.min(minLength, right - left + 1);
        sum -= nums[left];
        left++;
    }
    right++;
   }
   return minLength === Infinity ? 0 : minLength;
}

/**
 * 方法三：前缀和 + 二分查找法 - O(n log n)
 * 
 * 🔍 前缀和 + 二分思路：
 * - 计算前缀和数组 prefixSum
 * - 对每个起始位置 i，二分查找最小的 j 使得 prefixSum[j] - prefixSum[i] >= target
 * - 这种方法适用于有负数的情况（本题用不到，但是好思路）
 * 
 * @param {number} target - 目标和
 * @param {number[]} nums - 正整数数组
 * @return {number} - 最小长度，不存在返回0
 */
function minSubArrayLenBinarySearch(target, nums) {
    // TODO: 可选实现 - 前缀和 + 二分查找
    //
    // 💡 思路提示：
    // 1. 构建前缀和数组 prefixSum
    // 2. 对每个起始位置 i，二分查找合适的结束位置 j
    // 3. 使用 prefixSum[j] - prefixSum[i] >= target 作为判断条件
    // 4. 更新最小长度
    
}

// ==================== 标准答案（供参考，请先自己实现） ====================

/**
 * 标准答案 - 暴力法
 */
function minSubArrayLenBruteAnswer(target, nums) {
    let minLength = Infinity;
    
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;
        for (let j = i; j < nums.length; j++) {
            sum += nums[j];
            if (sum >= target) {
                minLength = Math.min(minLength, j - i + 1);
                break; // 找到就退出，因为要最短的
            }
        }
    }
    
    return minLength === Infinity ? 0 : minLength;
}

/**
 * 标准答案 - 滑动窗口法
 */
function minSubArrayLenSlidingWindowAnswer(target, nums) {
    let left = 0;
    let sum = 0;
    let minLength = Infinity;
    
    for (let right = 0; right < nums.length; right++) {
        sum += nums[right]; // 扩展窗口
        
        // 当窗口和 >= target 时，尝试收缩窗口
        while (sum >= target) {
            minLength = Math.min(minLength, right - left + 1);
            sum -= nums[left]; // 收缩窗口
            left++;
        }
    }
    
    return minLength === Infinity ? 0 : minLength;
}

/**
 * 标准答案 - 前缀和 + 二分查找
 */
function minSubArrayLenBinarySearchAnswer(target, nums) {
    const n = nums.length;
    const prefixSum = new Array(n + 1).fill(0);
    
    // 构建前缀和数组
    for (let i = 0; i < n; i++) {
        prefixSum[i + 1] = prefixSum[i] + nums[i];
    }
    
    let minLength = Infinity;
    
    for (let i = 0; i < n; i++) {
        // 二分查找最小的 j 使得 prefixSum[j] - prefixSum[i] >= target
        const targetSum = prefixSum[i] + target;
        let left = i + 1, right = n;
        
        while (left <= right) {
            const mid = Math.floor((left + right) / 2);
            if (prefixSum[mid] >= targetSum) {
                minLength = Math.min(minLength, mid - i);
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
    }
    
    return minLength === Infinity ? 0 : minLength;
}

// ==================== 测试用例 ====================

const testCases = [
    {
        name: "测试用例 1 - 基本情况",
        target: 7,
        nums: [2, 3, 1, 2, 4, 3],
        expected: 2 // [4, 3]
    },
    {
        name: "测试用例 2 - 单个元素就够",
        target: 4,
        nums: [1, 4, 4],
        expected: 1 // [4]
    },
    {
        name: "测试用例 3 - 无解情况",
        target: 11,
        nums: [1, 1, 1, 1, 1, 1, 1, 1],
        expected: 0 // 无法达到
    },
    {
        name: "测试用例 4 - 整个数组才够",
        target: 15,
        nums: [1, 2, 3, 4, 5],
        expected: 5 // [1, 2, 3, 4, 5]
    },
    {
        name: "测试用例 5 - 单元素数组",
        target: 1,
        nums: [1],
        expected: 1 // [1]
    },
    {
        name: "测试用例 6 - 连续大数",
        target: 5,
        nums: [2, 1, 2, 4, 3, 1],
        expected: 2 // [4, 3] 或 [2, 4]
    },
    {
        name: "测试用例 7 - 大目标值",
        target: 213,
        nums: [12, 28, 83, 4, 25, 26, 25, 2, 25, 25, 25, 12],
        expected: 8
    },
    {
        name: "测试用例 8 - 边界情况",
        target: 3,
        nums: [1, 1, 1, 1, 1, 1, 1, 1],
        expected: 3 // [1, 1, 1]
    }
];

// ==================== 测试框架 ====================

/**
 * 运行单个测试用例
 */
function runSingleTest(testFunc, testCase) {
    const { name, target, nums, expected } = testCase;
    
    try {
        const result = testFunc(target, [...nums]); // 使用副本避免修改原数组
        const passed = result === expected;
        
        console.log(`\n${passed ? '✅' : '❌'} ${name}`);
        console.log(`   输入: target=${target}, nums=[${nums.join(', ')}]`);
        console.log(`   期望: ${expected}, 实际: ${result}`);
        
        if (!passed) {
            console.log(`   ❌ 测试失败！`);
        }
        
        return passed;
    } catch (error) {
        console.log(`\n❌ ${name}`);
        console.log(`   运行时错误: ${error.message}`);
        return false;
    }
}

/**
 * 运行所有测试
 */
function runAllTests(testFunc, funcName) {
    console.log(`\n🚀 开始测试 ${funcName}...`);
    console.log('='.repeat(60));
    
    let passedCount = 0;
    
    for (const testCase of testCases) {
        if (runSingleTest(testFunc, testCase)) {
            passedCount++;
        }
    }
    
    console.log('\n' + '='.repeat(60));
    console.log(`📊 测试结果: ${passedCount}/${testCases.length} 通过`);
    
    if (passedCount === testCases.length) {
        console.log('🎉 所有测试通过！');
    } else {
        console.log('💪 继续加油，还有几个测试没通过！');
    }
    
    return passedCount === testCases.length;
}

/**
 * 性能测试对比
 */
function performanceComparison() {
    console.log(`\n⚡ 性能测试对比`);
    console.log('='.repeat(40));
    
    // 生成大测试数组
    const bigArray = [];
    for (let i = 0; i < 10000; i++) {
        bigArray.push(Math.floor(Math.random() * 100) + 1);
    }
    const target = 500;
    
    console.log(`测试数组大小: ${bigArray.length}`);
    console.log(`目标值: ${target}`);
    
    // 测试暴力法（小数据）
    const smallArray = bigArray.slice(0, 1000);
    console.time('🔨 暴力法耗时');
    const result1 = minSubArrayLenBruteAnswer(target, smallArray);
    console.timeEnd('🔨 暴力法耗时');
    
    // 测试滑动窗口法
    console.time('🪟 滑动窗口法耗时');
    const result2 = minSubArrayLenSlidingWindowAnswer(target, bigArray);
    console.timeEnd('🪟 滑动窗口法耗时');
    
    // 测试二分查找法
    console.time('🔍 二分查找法耗时');
    const result3 = minSubArrayLenBinarySearchAnswer(target, bigArray);
    console.timeEnd('🔍 二分查找法耗时');
    
    console.log(`\n💡 结论:`);
    console.log(`   - 暴力法: O(n²) - 只能处理小数据`);
    console.log(`   - 滑动窗口法: O(n) - 最优解，推荐使用`);
    console.log(`   - 二分查找法: O(n log n) - 适用于有负数的情况`);
    console.log(`   - 结果一致性: ${result2 === result3 ? '✅ 一致' : '❌ 不一致'}`);
}

/**
 * 可视化演示滑动窗口过程
 */
function visualDemo(target, nums) {
    console.log(`\n🎬 滑动窗口可视化演示`);
    console.log(`数组: [${nums.join(', ')}], 目标: ${target}`);
    console.log('='.repeat(50));
    
    let left = 0, sum = 0, minLength = Infinity;
    let step = 1;
    
    for (let right = 0; right < nums.length; right++) {
        sum += nums[right];
        
        // 显示窗口扩展
        const window = nums.slice(left, right + 1);
        console.log(`\n📍 步骤${step++}: 扩展窗口`);
        console.log(`   窗口: [${window.join(', ')}] (位置${left}-${right})`);
        console.log(`   当前和: ${sum}, 目标: ${target}`);
        
        // 尝试收缩窗口
        while (sum >= target) {
            const currentLength = right - left + 1;
            minLength = Math.min(minLength, currentLength);
            
            console.log(`   🎉 达标！长度=${currentLength}, 最小长度=${minLength === Infinity ? '∞' : minLength}`);
            
            if (left <= right) {
                console.log(`   🔄 收缩窗口: 移除 nums[${left}]=${nums[left]}`);
                sum -= nums[left];
                left++;
                
                if (left <= right) {
                    const newWindow = nums.slice(left, right + 1);
                    console.log(`   收缩后: [${newWindow.join(', ')}], 和=${sum}`);
                }
            }
        }
    }
    
    console.log(`\n🎯 最终结果: ${minLength === Infinity ? 0 : minLength}`);
    return minLength === Infinity ? 0 : minLength;
}

/**
 * 算法复杂度分析
 */
function complexityAnalysis() {
    console.log(`\n📊 算法复杂度分析`);
    console.log('='.repeat(40));
    
    console.log(`🔨 暴力法:`);
    console.log(`   ⏱️  时间复杂度: O(n²)`);
    console.log(`   💾 空间复杂度: O(1)`);
    console.log(`   💭 思路: 枚举所有子数组`);
    console.log(`   ❌ 缺点: 效率低，大数据超时`);
    
    console.log(`\n🪟 滑动窗口法:`);
    console.log(`   ⏱️  时间复杂度: O(n)`);
    console.log(`   💾 空间复杂度: O(1)`);
    console.log(`   💭 思路: 双指针动态调整窗口`);
    console.log(`   ✅ 优点: 效率最高，推荐使用`);
    
    console.log(`\n🔍 二分查找法:`);
    console.log(`   ⏱️  时间复杂度: O(n log n)`);
    console.log(`   💾 空间复杂度: O(n) - 需要前缀和数组`);
    console.log(`   💭 思路: 前缀和 + 二分查找`);
    console.log(`   🎯 适用: 有负数的情况`);
    
    console.log(`\n🏆 推荐: 滑动窗口法 - 简洁高效，面试必会！`);
}

/**
 * 滑动窗口算法模板
 */
function slidingWindowTemplate() {
    console.log(`\n📋 滑动窗口算法模板`);
    console.log('='.repeat(40));
    
    console.log(`
🪟 滑动窗口通用模板:

function slidingWindow(nums, condition) {
    let left = 0;
    let sum = 0; // 或其他状态变量
    let result = 初始值;
    
    for (let right = 0; right < nums.length; right++) {
        // 1. 扩展窗口：加入 nums[right]
        sum += nums[right];
        
        // 2. 收缩窗口：当满足某种条件时
        while (满足收缩条件) {
            // 3. 更新结果
            result = 更新逻辑;
            
            // 4. 移除 nums[left]，收缩窗口
            sum -= nums[left];
            left++;
        }
    }
    
    return result;
}

🎯 关键要素:
1. 什么时候扩展窗口? → for循环控制right
2. 什么时候收缩窗口? → while循环判断条件
3. 如何更新答案? → 在收缩过程中更新
4. 窗口状态如何维护? → sum等状态变量
    `);
}

// ==================== 使用说明 ====================

function showUsage() {
    console.log(`
🎯 长度最小的子数组 - 练习指南

📝 任务：
1. 实现 minSubArrayLenBrute() - 暴力法（理解基础）
2. 实现 minSubArrayLenSlidingWindow() - 滑动窗口法（重点掌握！）
3. 实现 minSubArrayLenBinarySearch() - 二分查找法（进阶挑战）

🔧 测试命令：
// 测试暴力法
runAllTests(minSubArrayLenBrute, "暴力法");

// 测试滑动窗口法（重点！）
runAllTests(minSubArrayLenSlidingWindow, "滑动窗口法");

// 测试二分查找法
runAllTests(minSubArrayLenBinarySearch, "二分查找法");

// 查看标准答案
runAllTests(minSubArrayLenSlidingWindowAnswer, "标准答案-滑动窗口");

// 性能对比测试
performanceComparison();

// 可视化演示
visualDemo(7, [2, 3, 1, 2, 4, 3]);

// 复杂度分析
complexityAnalysis();

// 算法模板
slidingWindowTemplate();

💡 核心提示：
🔨 暴力法：
  - 双重循环枚举所有子数组
  - 时间复杂度O(n²)，理解基础思路

🪟 滑动窗口法（重点掌握）：
  - 核心：双指针动态调整窗口大小
  - right扩展，left收缩，每个元素最多访问2次
  - 时间复杂度O(n)，效率最高

🔍 二分查找法：
  - 前缀和 + 二分查找
  - 适用于有负数的扩展情况
  - 时间复杂度O(n log n)

🎮 重点练习滑动窗口法，这是最重要的算法模式！
    `);
}

// 显示使用说明
showUsage();

// ==================== 快捷测试命令 ====================

// 取消注释下面的代码来测试你的实现：

// console.log("\n🧪 测试你的暴力法实现:");
// runAllTests(minSubArrayLenBrute, "你的暴力法实现");

// console.log("\n🧪 测试你的滑动窗口实现:");
// runAllTests(minSubArrayLenSlidingWindow, "你的滑动窗口实现");

// console.log("\n🧪 可视化演示:");
// visualDemo(7, [2, 3, 1, 2, 4, 3]);

// console.log("\n📚 参考标准答案:");
// runAllTests(minSubArrayLenSlidingWindowAnswer, "标准答案-滑动窗口");

// console.log("\n⚡ 性能对比:");
// performanceComparison();

// console.log("\n📋 算法模板:");
// slidingWindowTemplate();
