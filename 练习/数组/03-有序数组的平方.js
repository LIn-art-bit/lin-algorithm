/**
 * LeetCode 977. 有序数组的平方
 * 
 * 给你一个按 非递减顺序 排序的整数数组 nums，返回 每个数字的平方 组成的新数组，
 * 要求也按 非递减顺序 排序。
 * 
 * 示例 1:
 * 输入：nums = [-4,-1,0,3,10]
 * 输出：[0,1,9,16,100]
 * 解释：平方后，数组变为 [16,1,0,9,100]
 *      排序后，数组变为 [0,1,9,16,100]
 * 
 * 示例 2:
 * 输入：nums = [-7,-3,2,3,11]
 * 输出：[4,9,9,49,121]
 * 
 * 示例 3:
 * 输入：nums = [-5,-3,-2,-1]
 * 输出：[1,4,9,25]
 * 
 * 提示：
 * - 1 <= nums.length <= 10^4
 * - -10^4 <= nums[i] <= 10^4
 * - nums 已按 非递减顺序 排序
 * 
 * 进阶：请你设计时间复杂度为 O(n) 的算法解决本问题
 */

/**
 * 方法一：暴力排序法 - O(n + nlogn)
 * 
 * 🔨 暴力法思路：
 * - 先将所有元素平方
 * - 然后对结果数组进行排序
 * 
 * 💭 形象理解：
 * - 就像让所有数字先"变身"，然后重新排队
 * - 简单直接，但没有利用原数组已有序的特性
 * 
 * @param {number[]} nums - 非递减有序数组
 * @return {number[]} - 平方后的非递减有序数组
 */
function sortedSquaresBrute(nums) {
    // TODO: 请在这里实现暴力排序法
    // 
    // 💡 思路提示：
    // 1. 遍历数组，将每个元素平方
    // 2. 对平方后的数组进行排序
    // 3. 返回排序后的数组
    
    // 第一步：所有元素平方
    
    // 第二步：排序
    
    // 返回结果
}

/**
 * 方法二：双指针法 - O(n) 推荐解法！
 * 
 * 🚀 双指针法思路：
 * - 平方后的最大值一定在原数组的两端（最左或最右）
 * - 使用双指针从两端向中间收敛
 * - 比较两端的平方值，大的放到结果数组的末尾
 * 
 * 🎯 核心洞察：
 * - 左端：负数绝对值越大，平方越大
 * - 右端：正数越大，平方越大  
 * - 中间：绝对值相对较小
 * 
 * @param {number[]} nums - 非递减有序数组
 * @return {number[]} - 平方后的非递减有序数组
 */
function sortedSquaresTwoPointers(nums) {
    let left = 0;
    let right = nums.length - 1;
    let k = right;
    let result = new Array(k + 1);
    while(left <= right) {
        let leftSqure = nums[left] * nums[left];
        let rightSqure = nums[right] * nums[right];
        if(leftSqure > rightSqure) {
            result[k] = leftSqure;
            left++;
        } else {
            result[k] = rightSqure;
            right--;
        }
        k--;
    }
    return result;
}

/**
 * 方法三：找分界点法（进阶思路）
 * 
 * 🎯 分界点思路：
 * - 找到负数和非负数的分界点
 * - 从分界点向两边扩展，类似归并排序的合并过程
 * - 比较左边负数的平方和右边正数的平方
 * 
 * @param {number[]} nums - 非递减有序数组
 * @return {number[]} - 平方后的非递减有序数组
 */
function sortedSquaresMerge(nums) {
    // TODO: 可选实现 - 分界点法
    //
    // 💡 思路提示：
    // 1. 找到第一个非负数的位置作为分界点
    // 2. 设置两个指针，一个向左扩展（负数），一个向右扩展（正数）
    // 3. 比较两边的平方值，小的先放入结果数组
    // 4. 处理剩余元素
    
}

// ==================== 标准答案（供参考，请先自己实现） ====================

/**
 * 标准答案 - 暴力排序法
 */
function sortedSquaresBruteAnswer(nums) {
    // 先平方，后排序
    const result = nums.map(num => num * num);
    result.sort((a, b) => a - b);
    return result;
}

/**
 * 标准答案 - 双指针法
 */
function sortedSquaresTwoPointersAnswer(nums) {
    const n = nums.length;
    const result = new Array(n);
    
    let left = 0;
    let right = n - 1;
    let k = n - 1; // 从结果数组末尾开始填充
    
    while (left <= right) {
        const leftSquare = nums[left] * nums[left];
        const rightSquare = nums[right] * nums[right];
        
        if (leftSquare > rightSquare) {
            result[k] = leftSquare;
            left++;
        } else {
            result[k] = rightSquare;
            right--;
        }
        k--;
    }
    
    return result;
}

/**
 * 标准答案 - 分界点法
 */
function sortedSquaresMergeAnswer(nums) {
    const n = nums.length;
    
    // 找到第一个非负数的位置
    let negEnd = -1; // 负数部分的结束位置
    for (let i = 0; i < n; i++) {
        if (nums[i] < 0) {
            negEnd = i;
        } else {
            break;
        }
    }
    
    const result = [];
    let i = negEnd;      // 负数指针，从右往左
    let j = negEnd + 1;  // 非负数指针，从左往右
    
    // 归并两部分
    while (i >= 0 && j < n) {
        const leftSq = nums[i] * nums[i];
        const rightSq = nums[j] * nums[j];
        
        if (leftSq < rightSq) {
            result.push(leftSq);
            i--;
        } else {
            result.push(rightSq);
            j++;
        }
    }
    
    // 处理剩余负数
    while (i >= 0) {
        result.push(nums[i] * nums[i]);
        i--;
    }
    
    // 处理剩余非负数
    while (j < n) {
        result.push(nums[j] * nums[j]);
        j++;
    }
    
    return result;
}

// ==================== 测试用例 ====================

const testCases = [
    {
        name: "测试用例 1 - 混合正负数",
        nums: [-4, -1, 0, 3, 10],
        expected: [0, 1, 9, 16, 100]
    },
    {
        name: "测试用例 2 - 包含重复元素",
        nums: [-7, -3, 2, 3, 11],
        expected: [4, 9, 9, 49, 121]
    },
    {
        name: "测试用例 3 - 全为负数",
        nums: [-5, -3, -2, -1],
        expected: [1, 4, 9, 25]
    },
    {
        name: "测试用例 4 - 全为正数",
        nums: [1, 2, 3, 4, 5],
        expected: [1, 4, 9, 16, 25]
    },
    {
        name: "测试用例 5 - 单个元素",
        nums: [-3],
        expected: [9]
    },
    {
        name: "测试用例 6 - 包含0",
        nums: [-2, 0, 1],
        expected: [0, 1, 4]
    },
    {
        name: "测试用例 7 - 大数组",
        nums: [-10, -9, -8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        expected: [0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 100, 81, 64, 49, 36, 25, 16, 9, 4, 1].sort((a, b) => a - b)
    },
    {
        name: "测试用例 8 - 边界情况",
        nums: [-1, 0, 1],
        expected: [0, 1, 1]
    }
];

// ==================== 测试框架 ====================

/**
 * 数组相等检查
 */
function arraysEqual(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) return false;
    }
    return true;
}

/**
 * 运行单个测试用例
 */
function runSingleTest(testFunc, testCase) {
    const { name, nums, expected } = testCase;
    
    try {
        const inputCopy = [...nums]; // 保存原始输入
        const result = testFunc([...nums]); // 使用副本避免修改原数组
        const passed = arraysEqual(result, expected);
        
        console.log(`\n${passed ? '✅' : '❌'} ${name}`);
        console.log(`   输入: [${inputCopy.join(', ')}]`);
        console.log(`   期望: [${expected.join(', ')}]`);
        console.log(`   实际: [${result.join(', ')}]`);
        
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
    for (let i = -5000; i <= 5000; i++) {
        bigArray.push(i);
    }
    
    console.log(`测试数组大小: ${bigArray.length}`);
    
    // 测试暴力法
    console.time('🔨 暴力法耗时');
    const result1 = sortedSquaresBruteAnswer([...bigArray]);
    console.timeEnd('🔨 暴力法耗时');
    
    // 测试双指针法
    console.time('🚀 双指针法耗时');
    const result2 = sortedSquaresTwoPointersAnswer([...bigArray]);
    console.timeEnd('🚀 双指针法耗时');
    
    // 验证结果一致性
    const resultsMatch = arraysEqual(result1, result2);
    console.log(`\n结果一致性: ${resultsMatch ? '✅ 一致' : '❌ 不一致'}`);
    
    console.log(`\n💡 结论:`);
    console.log(`   - 暴力法: O(n + nlogn) = O(nlogn)`);
    console.log(`   - 双指针法: O(n)`);
    console.log(`   - 双指针法在大数据量下优势明显！`);
}

/**
 * 可视化演示双指针过程
 */
function visualDemo(nums) {
    console.log(`\n🎬 双指针可视化演示`);
    console.log(`原数组: [${nums.join(', ')}]`);
    console.log('='.repeat(50));
    
    const n = nums.length;
    const result = new Array(n);
    let left = 0, right = n - 1, k = n - 1;
    let step = 1;
    
    while (left <= right) {
        // 显示当前指针位置
        const pointers = nums.map((v, i) => {
            if (i === left && i === right) return `[${v}]`; // 指针重合
            if (i === left) return `L${v}`;  // 左指针
            if (i === right) return `R${v}`; // 右指针
            return `${v}`;
        });
        
        console.log(`\n📍 第${step}步:`);
        console.log(`   数组状态: [${pointers.join(', ')}]`);
        
        const leftSq = nums[left] * nums[left];
        const rightSq = nums[right] * nums[right];
        
        console.log(`   左端: ${nums[left]}² = ${leftSq}`);
        console.log(`   右端: ${nums[right]}² = ${rightSq}`);
        
        if (leftSq > rightSq) {
            result[k] = leftSq;
            console.log(`   🏆 左端更大！将 ${leftSq} 放到位置 ${k}`);
            left++;
        } else {
            result[k] = rightSq;
            console.log(`   🏆 右端更大！将 ${rightSq} 放到位置 ${k}`);
            right--;
        }
        
        // 显示结果数组当前状态
        const resultDisplay = result.map((v, i) => 
            v !== undefined ? v : '?'
        );
        console.log(`   结果数组: [${resultDisplay.join(', ')}]`);
        
        k--;
        step++;
    }
    
    console.log(`\n🎯 最终结果: [${result.join(', ')}]`);
    return result;
}

/**
 * 算法复杂度分析
 */
function complexityAnalysis() {
    console.log(`\n📊 算法复杂度分析`);
    console.log('='.repeat(40));
    
    console.log(`🔨 暴力排序法:`);
    console.log(`   ⏱️  时间复杂度: O(n + nlogn) = O(nlogn)`);
    console.log(`   💾 空间复杂度: O(1) 或 O(n) (取决于是否原地修改)`);
    console.log(`   💭 思路: 先平方，后排序`);
    
    console.log(`\n🚀 双指针法:`);
    console.log(`   ⏱️  时间复杂度: O(n)`);
    console.log(`   💾 空间复杂度: O(n) (需要额外结果数组)`);
    console.log(`   💭 思路: 利用有序特性，从两端向中间`);
    
    console.log(`\n🎯 分界点法:`);
    console.log(`   ⏱️  时间复杂度: O(n)`);
    console.log(`   💾 空间复杂度: O(n)`);
    console.log(`   💭 思路: 类似归并排序的合并过程`);
    
    console.log(`\n🏆 推荐: 双指针法 - 思路清晰，效率最高！`);
}

// ==================== 使用说明 ====================

function showUsage() {
    console.log(`
🎯 有序数组的平方 - 练习指南

📝 任务：
1. 实现 sortedSquaresBrute() - 暴力排序法（理解基础）
2. 实现 sortedSquaresTwoPointers() - 双指针法（重点掌握！）
3. 实现 sortedSquaresMerge() - 分界点法（进阶挑战）

🔧 测试命令：
// 测试暴力法
runAllTests(sortedSquaresBrute, "暴力排序法");

// 测试双指针法（重点！）
runAllTests(sortedSquaresTwoPointers, "双指针法");

// 测试分界点法
runAllTests(sortedSquaresMerge, "分界点法");

// 查看标准答案
runAllTests(sortedSquaresTwoPointersAnswer, "标准答案-双指针");

// 性能对比测试
performanceComparison();

// 可视化演示
visualDemo([-4, -1, 0, 3, 10]);

// 复杂度分析
complexityAnalysis();

💡 核心提示：
🔨 暴力法：
  - 简单直接：先平方，后排序
  - 时间复杂度O(nlogn)，没有利用有序特性

🚀 双指针法（重点掌握）：
  - 核心洞察：平方后最大值一定在两端
  - 从两端向中间收敛，倒序填充结果数组
  - 时间复杂度O(n)，效率最高

🎯 分界点法：
  - 找到负数和非负数的分界点
  - 类似归并排序的合并过程
  - 理解归并思想的好例子

🎮 先尝试双指针法，这是面试的重点！
    `);
}

// 显示使用说明
showUsage();

// ==================== 快捷测试命令 ====================

// 取消注释下面的代码来测试你的实现：

// console.log("\n🧪 测试你的暴力法实现:");
// runAllTests(sortedSquaresBrute, "你的暴力法实现");

// console.log("\n🧪 测试你的双指针实现:");
// runAllTests(sortedSquaresTwoPointers, "你的双指针实现");

// console.log("\n🧪 可视化演示:");
// visualDemo([-4, -1, 0, 3, 10]);

// console.log("\n📚 参考标准答案:");
// runAllTests(sortedSquaresTwoPointersAnswer, "标准答案-双指针");

// console.log("\n⚡ 性能对比:");
// performanceComparison();
