/**
 * LeetCode 27. 移除元素
 * 
 * 给你一个数组 nums 和一个值 val，你需要 原地 移除所有数值等于 val 的元素，
 * 并返回移除后数组的新长度。
 * 
 * 不要使用额外的数组空间，你必须仅使用 O(1) 额外空间并原地修改输入数组。
 * 元素的顺序可以改变。你不需要考虑数组中超出新长度后面的元素。
 * 
 * 示例 1:
 * 输入: nums = [3,2,2,3], val = 3
 * 输出: 2, nums = [2,2,_,_]
 * 解释: 函数应该返回新的长度 2, 并且 nums 中的前两个元素均为 2。
 * 你不需要考虑数组中超出新长度后面的元素。
 * 
 * 示例 2:
 * 输入: nums = [0,1,2,2,3,0,4,2], val = 2
 * 输出: 5, nums = [0,1,3,0,4,_,_,_]
 * 解释: 函数应该返回新的长度 5, 并且 nums 中的前五个元素为 0, 1, 3, 0, 4。
 * 注意这五个元素可以任意顺序返回。你不需要考虑数组中超出新长度后面的元素。
 * 
 * 提示：
 * - 0 <= nums.length <= 100
 * - 0 <= nums[i] <= 50
 * - 0 <= val <= 100
 * 
 * 时间复杂度要求: O(n)
 * 空间复杂度要求: O(1)
 */

/**
 * 方法一：双指针法（快慢指针）- 推荐解法
 * 
 * 🚀 双指针法思路：
 * - 快指针(fast)：负责遍历数组，寻找"好住户"（不等于val的元素）
 * - 慢指针(slow)：负责安排位置，指向下一个"好住户"应该放的位置
 * 
 * 🏠 形象理解：
 * - 快指针是"寻找者"，不断往前找不需要删除的元素
 * - 慢指针是"安排者"，为找到的好元素安排新位置
 * - 当fast找到好元素时，放到slow位置，然后slow前进一位
 * 
 * @param {number[]} nums - 原数组（会被原地修改）
 * @param {number} val - 要移除的值
 * @return {number} - 移除后数组的新长度
 */
function removeElementTwoPointers(nums, val) {
    // TODO: 
    let slow = 0;
    for(let fast = 0; fast < nums.length; fast++) {
        if(nums[fast] !== val) {
            nums[slow] = nums[fast];
            slow++;
        }
    }
    return slow;
    // 
    // 💡 思路提示：
    // 1. 初始化快慢指针，都从0开始
    // 2. 快指针遍历整个数组
    // 3. 当快指针指向的元素不等于val时，将其复制到慢指针位置
    // 4. 慢指针只在复制元素后才前进
    // 5. 最终慢指针的值就是新数组的长度
    
    // 定义快慢指针
    
    // 快指针遍历数组
    
    // 判断当前元素是否需要保留
    
    // 返回新数组长度
}

/**
 * 方法二：相向双指针法（优化版）
 * 
 * 🎯 相向双指针思路：
 * - left指针从左往右找需要删除的元素
 * - right指针从右往左找不需要删除的元素  
 * - 找到后，用right的元素覆盖left的元素
 * 
 * ⚡ 优势：减少不必要的赋值操作
 * 
 * @param {number[]} nums - 原数组
 * @param {number} val - 要移除的值
 * @return {number} - 新长度
 */
function removeElementTwoPointersOptimized(nums, val) {
    // TODO: 
    let left = 0;
    let right = nums.length - 1;
    while(left <= right) {
        if(nums[left] === val) {
            nums[left] = nums[right];
            right--;
        } 
        left++;
    }
    return left;
    //
    // 💡 思路提示：
    // 1. left从0开始，right从length-1开始
    // 2. left向右找等于val的元素
    // 3. right向左找不等于val的元素
    // 4. 将right位置的元素复制到left位置
    // 5. 继续直到left > right
    
    // 定义左右指针
    
    // 相向而行
    
    // 寻找需要交换的位置
    
    // 执行交换
    
    // 返回结果
}

/**
 * 方法三：暴力法（了解即可）
 * 
 * 🔨 暴力法思路：
 * - 遇到要删除的元素，就让后面所有元素往前移一位
 * - 时间复杂度O(n²)，效率较低
 * 
 * @param {number[]} nums - 原数组
 * @param {number} val - 要移除的值  
 * @return {number} - 新长度
 */
function removeElementBrute(nums, val) {
    // TODO: 可选实现 - 暴力法
    let size = nums.length;
   for(let i = 0; i < size; i++) {
    if(nums[i] === val) {
        for(let j = i + 1; j < size; j++) {
            nums[j - 1] = nums[j];
        }
        i--;
        size--;
    }
   }
   return size;
    //
    // 💡 思路提示：
    // 1. 遍历数组，找到等于val的元素
    // 2. 将该元素后面的所有元素往前移一位
    // 3. 数组长度减1，当前索引减1（重新检查当前位置）
    // 4. 继续遍历直到结束
    
}

// ==================== 标准答案（供参考，请先自己实现） ====================

/**
 * 标准答案 - 双指针法
 */
function removeElementTwoPointersAnswer(nums, val) {
    let slow = 0; // 慢指针：指向下一个有效元素应该放置的位置
    
    for (let fast = 0; fast < nums.length; fast++) {
        // 快指针遍历数组，寻找不等于val的元素
        if (nums[fast] !== val) {
            nums[slow] = nums[fast]; // 将有效元素放到slow位置
            slow++; // 为下一个有效元素准备位置
        }
        // 如果nums[fast] === val，快指针继续前进，慢指针保持不动
    }
    
    return slow; // slow就是新数组的长度
}

/**
 * 标准答案 - 相向双指针法
 */
function removeElementTwoPointersOptimizedAnswer(nums, val) {
    let left = 0;
    let right = nums.length - 1;
    
    while (left <= right) {
        if (nums[left] === val) {
            // 左侧找到需要删除的元素，用右侧元素覆盖
            nums[left] = nums[right];
            right--; // 右指针左移
        } else {
            // 左侧元素无需删除，左指针右移
            left++;
        }
    }
    
    return left; // left就是新数组的长度
}

/**
 * 标准答案 - 暴力法
 */
function removeElementBruteAnswer(nums, val) {
    let size = nums.length;
    
    for (let i = 0; i < size; i++) {
        if (nums[i] === val) {
            // 发现需要移除的元素，将后面所有元素前移
            for (let j = i + 1; j < size; j++) {
                nums[j - 1] = nums[j];
            }
            i--; // 重新检查当前位置（因为有新元素移动过来）
            size--; // 数组有效长度减1
        }
    }
    
    return size;
}

// ==================== 测试用例 ====================

const testCases = [
    {
        name: "测试用例 1 - 基本情况",
        nums: [3, 2, 2, 3],
        val: 3,
        expected: 2,
        expectedArray: [2, 2] // 期望的前n个元素
    },
    {
        name: "测试用例 2 - 复杂情况",
        nums: [0, 1, 2, 2, 3, 0, 4, 2],
        val: 2,
        expected: 5,
        expectedArray: [0, 1, 3, 0, 4] // 顺序可能不同，但元素要对
    },
    {
        name: "测试用例 3 - 全部移除",
        nums: [2, 2, 2, 2],
        val: 2,
        expected: 0,
        expectedArray: []
    },
    {
        name: "测试用例 4 - 无需移除",
        nums: [1, 3, 5, 7],
        val: 2,
        expected: 4,
        expectedArray: [1, 3, 5, 7]
    },
    {
        name: "测试用例 5 - 单个元素移除",
        nums: [1],
        val: 1,
        expected: 0,
        expectedArray: []
    },
    {
        name: "测试用例 6 - 单个元素保留",
        nums: [1],
        val: 2,
        expected: 1,
        expectedArray: [1]
    },
    {
        name: "测试用例 7 - 空数组",
        nums: [],
        val: 1,
        expected: 0,
        expectedArray: []
    },
    {
        name: "测试用例 8 - 首尾都需移除",
        nums: [2, 1, 3, 2],
        val: 2,
        expected: 2,
        expectedArray: [1, 3] // 顺序可能不同
    }
];

// ==================== 测试框架 ====================

/**
 * 检查两个数组是否包含相同元素（忽略顺序）
 */
function arraysHaveSameElements(arr1, arr2) {
    if (arr1.length !== arr2.length) return false;
    
    const count1 = {};
    const count2 = {};
    
    // 统计arr1中每个元素的个数
    for (let num of arr1) {
        count1[num] = (count1[num] || 0) + 1;
    }
    
    // 统计arr2中每个元素的个数
    for (let num of arr2) {
        count2[num] = (count2[num] || 0) + 1;
    }
    
    // 比较两个计数对象
    for (let key in count1) {
        if (count1[key] !== count2[key]) return false;
    }
    
    return true;
}

/**
 * 运行单个测试用例
 */
function runSingleTest(testFunc, testCase) {
    const { name, nums, val, expected, expectedArray } = testCase;
    
    try {
        const inputCopy = [...nums]; // 保存原始输入用于显示
        const result = testFunc([...nums], val); // 传入副本避免影响后续测试
        
        // 检查返回的长度
        const lengthCorrect = result === expected;
        
        // 检查数组前result个元素是否正确
        const resultArray = nums.slice(0, result);
        const arrayCorrect = arraysHaveSameElements(resultArray, expectedArray);
        
        const passed = lengthCorrect && arrayCorrect;
        
        console.log(`\n${passed ? '✅' : '❌'} ${name}`);
        console.log(`   输入: nums = [${inputCopy.join(',')}], val = ${val}`);
        console.log(`   期望长度: ${expected}, 实际长度: ${result}`);
        console.log(`   期望数组: [${expectedArray.join(',')}]`);
        console.log(`   实际数组: [${resultArray.join(',')}]`);
        
        if (!passed) {
            if (!lengthCorrect) console.log(`   ❌ 长度不正确！`);
            if (!arrayCorrect) console.log(`   ❌ 数组元素不正确！`);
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
}

/**
 * 性能测试
 */
function performanceTest(testFunc, funcName) {
    console.log(`\n⚡ ${funcName} 性能测试`);
    
    // 生成大数组：一半是目标值，一半不是
    const bigArray = [];
    for (let i = 0; i < 10000; i++) {
        bigArray.push(i % 2 === 0 ? 999 : i); // 偶数位置放999（要删除的值）
    }
    const target = 999;
    
    console.time(`${funcName} 执行时间`);
    const result = testFunc([...bigArray], target);
    console.timeEnd(`${funcName} 执行时间`);
    
    console.log(`处理 ${bigArray.length} 个元素，删除目标值 ${target}`);
    console.log(`结果长度: ${result} (期望: 5000)`);
    console.log(`结果: ${result === 5000 ? '✅ 正确' : '❌ 错误'}`);
}

/**
 * 动画演示（可视化双指针过程）
 */
function visualDemo(nums, val) {
    console.log(`\n🎬 双指针动画演示`);
    console.log(`原数组: [${nums.join(', ')}], 移除值: ${val}`);
    console.log('='.repeat(40));
    
    let slow = 0;
    let numsDemo = [...nums]; // 复制数组用于演示
    
    for (let fast = 0; fast < nums.length; fast++) {
        // 显示当前状态
        const arr = numsDemo.map((v, i) => {
            if (i === slow && i === fast) return `[${v}]`; // 快慢指针重合
            if (i === slow) return `s${v}`;  // 慢指针
            if (i === fast) return `f${v}`;  // 快指针
            return `${v}`;
        });
        
        console.log(`步骤${fast + 1}: [${arr.join(', ')}]`);
        
        if (nums[fast] !== val) {
            numsDemo[slow] = nums[fast];
            console.log(`   ➡️ ${nums[fast]} 不等于 ${val}，复制到位置 ${slow}`);
            slow++;
        } else {
            console.log(`   ❌ ${nums[fast]} 等于 ${val}，跳过`);
        }
    }
    
    console.log(`\n🎯 最终结果: [${numsDemo.slice(0, slow).join(', ')}], 长度: ${slow}`);
}

// ==================== 使用说明 ====================

function showUsage() {
    console.log(`
🎯 移除元素练习指南

📝 任务：
1. 实现 removeElementTwoPointers() - 双指针法（主要任务）
2. 实现 removeElementTwoPointersOptimized() - 相向双指针法（进阶）
3. 实现 removeElementBrute() - 暴力法（可选）

🔧 测试命令：
// 测试双指针法
runAllTests(removeElementTwoPointers, "双指针法");

// 测试相向双指针法
runAllTests(removeElementTwoPointersOptimized, "相向双指针法");

// 测试暴力法
runAllTests(removeElementBrute, "暴力法");

// 查看标准答案
runAllTests(removeElementTwoPointersAnswer, "标准答案-双指针");

// 性能测试
performanceTest(removeElementTwoPointers, "你的双指针实现");

// 可视化演示
visualDemo([3, 2, 2, 3], 3);

💡 关键提示：
🚀 双指针法：
  - slow指针：指向下一个有效元素的位置
  - fast指针：遍历数组寻找有效元素
  - 只有在找到有效元素时，slow才前进

⚡ 相向双指针法：
  - left找坏元素，right找好元素
  - 用好元素覆盖坏元素
  - 减少不必要的赋值操作

🔨 暴力法：
  - 发现坏元素就让所有人搬家
  - 时间复杂度O(n²)，了解即可

🎮 开始练习吧！先尝试双指针法，这是最重要的方法！
    `);
}

// 显示使用说明
showUsage();

// ==================== 快捷测试命令 ====================

// 取消注释下面的代码来测试你的实现：

// console.log("\n🧪 测试你的双指针实现:");
// runAllTests(removeElementTwoPointers, "你的双指针实现");

// console.log("\n🧪 测试你的相向双指针实现:");
// runAllTests(removeElementTwoPointersOptimized, "你的相向双指针实现");

// console.log("\n🧪 可视化演示:");
// visualDemo([3, 2, 2, 3], 3);

// console.log("\n📚 参考标准答案:");
// runAllTests(removeElementTwoPointersAnswer, "标准答案-双指针");
// runAllTests(removeElementTwoPointersOptimizedAnswer, "标准答案-相向双指针");
