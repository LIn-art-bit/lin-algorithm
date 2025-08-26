/**
 * LeetCode 704. 二分查找
 * 
 * 给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target，
 * 写一个函数搜索 nums 中的 target，如果目标值存在返回下标，否则返回 -1。
 * 
 * 示例 1:
 * 输入: nums = [-1,0,3,5,9,12], target = 9
 * 输出: 4
 * 解释: 9 出现在 nums 中并且下标为 4
 * 
 * 示例 2:
 * 输入: nums = [-1,0,3,5,9,12], target = 2
 * 输出: -1
 * 解释: 2 不存在 nums 中因此返回 -1
 * 
 * 提示：
 * - 你可以假设 nums 中的所有元素是不重复的。
 * - n 将在 [1, 10000] 之间。
 * - nums 的每个元素都将在 [-9999, 9999] 之间。
 * 
 * 时间复杂度要求: O(log n)
 * 空间复杂度要求: O(1)
 */

/**
 * 方法一：左闭右闭区间 [left, right]
 * @param {number[]} nums - 有序数组
 * @param {number} target - 目标值
 * @return {number} - 目标值的索引，不存在返回 -1
 */
function binarySearchClosed(nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while(left <= right) {
        let mid = left + Math.floor((right - left) / 2);
        if(nums[mid] === target) {
            return mid;
        } else if(nums[mid] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    
    return -1; // 在循环外面返回-1

 
}

/**
 * 方法二：左闭右开区间 [left, right)
 * @param {number[]} nums - 有序数组
 * @param {number} target - 目标值
 * @return {number} - 目标值的索引，不存在返回 -1
 */
function binarySearchHalfOpen(nums, target) {
    // TODO: 请在这里实现左闭右开区间的二分查找
    // 循环不变量：target 若存在，必在 [left, right) 区间内
    let left = 0;
    let right = nums.length;

    while(left < right) {
        let mid = left + Math.floor((right - left) / 2);
        if(nums[mid] === target) {
            return mid;
        } else if(nums[mid] > target) { 
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return -1;
}

// ==================== 标准答案（供参考，请先自己实现） ====================

/**
 * 标准答案 - 左闭右闭区间版本
 */
function binarySearchClosedAnswer(nums, target) {
    let left = 0;
    let right = nums.length - 1; // 包含最后一个元素
    
    while (left <= right) { // 当left == right时，区间[left, right]依然有效
        let mid = left + Math.floor((right - left) / 2); // 防止溢出
        
        if (nums[mid] === target) {
            return mid; // 找到目标值
        } else if (nums[mid] > target) {
            right = mid - 1; // target在左区间，排除mid
        } else {
            left = mid + 1; // target在右区间，排除mid
        }
    }
    
    return -1; // 未找到目标值
}

/**
 * 标准答案 - 左闭右开区间版本
 */
function binarySearchHalfOpenAnswer(nums, target) {
    let left = 0;
    let right = nums.length; // 不包含这个位置
    
    while (left < right) { // 当left == right时，区间[left, right)为空
        let mid = left + Math.floor((right - left) / 2);
        
        if (nums[mid] === target) {
            return mid; // 找到目标值
        } else if (nums[mid] > target) {
            right = mid; // target在左区间，不包含mid
        } else {
            left = mid + 1; // target在右区间，排除mid
        }
    }
    
    return -1; // 未找到目标值
}

// ==================== 测试用例 ====================

const testCases = [
    {
        name: "测试用例 1 - 找到目标值",
        nums: [-1, 0, 3, 5, 9, 12],
        target: 9,
        expected: 4
    },
    {
        name: "测试用例 2 - 目标值不存在",
        nums: [-1, 0, 3, 5, 9, 12],
        target: 2,
        expected: -1
    },
    {
        name: "测试用例 3 - 单个元素，找到",
        nums: [5],
        target: 5,
        expected: 0
    },
    {
        name: "测试用例 4 - 单个元素，未找到",
        nums: [5],
        target: 3,
        expected: -1
    },
    {
        name: "测试用例 5 - 找第一个元素",
        nums: [1, 2, 3, 4, 5],
        target: 1,
        expected: 0
    },
    {
        name: "测试用例 6 - 找最后一个元素",
        nums: [1, 2, 3, 4, 5],
        target: 5,
        expected: 4
    },
    {
        name: "测试用例 7 - 大数组",
        nums: Array.from({length: 1000}, (_, i) => i * 2), // [0, 2, 4, 6, ..., 1998]
        target: 888,
        expected: 444
    },
    {
        name: "测试用例 8 - 负数数组",
        nums: [-10, -5, -2, 0, 3, 8],
        target: -2,
        expected: 2
    }
];

// ==================== 测试框架 ====================

/**
 * 运行单个测试用例
 */
function runSingleTest(testFunc, testCase) {
    const { name, nums, target, expected } = testCase;
    
    try {
        const result = testFunc([...nums], target); // 传入副本避免修改原数组
        const passed = result === expected;
        
        console.log(`\n${passed ? '✅' : '❌'} ${name}`);
        console.log(`   输入: nums = [${nums.length > 10 ? nums.slice(0, 5).join(',') + '...' : nums.join(',')}], target = ${target}`);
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
    console.log('='.repeat(50));
    
    let passedCount = 0;
    
    for (const testCase of testCases) {
        if (runSingleTest(testFunc, testCase)) {
            passedCount++;
        }
    }
    
    console.log('\n' + '='.repeat(50));
    console.log(`📊 测试结果: ${passedCount}/${testCases.length} 通过`);
    
    if (passedCount === testCases.length) {
        console.log('🎉 所有测试通过！');
    } else {
        console.log('💪 继续加油，还有几个测试没通过！');
    }
}

/**
 * 性能测试
 */
function performanceTest(testFunc, funcName) {
    console.log(`\n⚡ ${funcName} 性能测试`);
    
    // 生成大数组
    const bigArray = Array.from({length: 100000}, (_, i) => i);
    const target = 99999;
    
    console.time(`${funcName} 执行时间`);
    const result = testFunc(bigArray, target);
    console.timeEnd(`${funcName} 执行时间`);
    
    console.log(`结果: ${result === 99999 ? '✅ 正确' : '❌ 错误'}`);
}

// ==================== 使用说明 ====================

function showUsage() {
    console.log(`
🎯 二分查找练习指南

📝 任务：
1. 实现 binarySearchClosed() - 左闭右闭区间版本
2. 实现 binarySearchHalfOpen() - 左闭右开区间版本

🔧 测试命令：
// 测试左闭右闭版本
runAllTests(binarySearchClosed, "左闭右闭版本");

// 测试左闭右开版本  
runAllTests(binarySearchHalfOpen, "左闭右开版本");

// 测试标准答案（供参考）
runAllTests(binarySearchClosedAnswer, "标准答案-左闭右闭");
runAllTests(binarySearchHalfOpenAnswer, "标准答案-左闭右开");

// 性能测试
performanceTest(binarySearchClosed, "你的实现");

💡 关键提示：
- 左闭右闭 [left, right]: 循环条件用 <=, 更新用 mid±1
- 左闭右开 [left, right): 循环条件用 <, 右更新用 mid
- 记住循环不变量：始终保持目标值在定义的区间内
- 防溢出：用 left + Math.floor((right - left) / 2)

🎮 开始练习吧！实现完成后运行测试看看效果！
    `);
}

// 显示使用说明
showUsage();

// ==================== 快捷测试命令 ====================

// 取消注释下面的代码来测试你的实现：

// console.log("\n🧪 测试你的左闭右闭实现:");
// runAllTests(binarySearchClosed, "你的左闭右闭实现");

// console.log("\n🧪 测试你的左闭右开实现:");
// runAllTests(binarySearchHalfOpen, "你的左闭右开实现");

// console.log("\n📚 参考标准答案:");
// runAllTests(binarySearchClosedAnswer, "标准答案-左闭右闭");
// runAllTests(binarySearchHalfOpenAnswer, "标准答案-左闭右开");
