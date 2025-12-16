"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
// 引入 vscode 模块，包含 VS Code 提供的所有 API
// 就像前端开发引入 React 或 Vue 一样，这里是我们与编辑器交互的桥梁
const vscode = require("vscode");
// activate 函数是插件的入口点
// 当插件被激活时（例如用户运行了我们注册的命令），VS Code 会调用这个函数
// 类似于 React 的 componentDidMount 或 Vue 的 onMounted
function activate(context) {
    // 在控制台输出日志，证明插件已经启动了
    // 注意：这里的 console.log 输出在 "Debug Console" (调试控制台) 面板中，而不是终端
    console.log(`[${new Date().toLocaleTimeString()}] 恭喜！你的扩展 "vscode-plugin-demo" 已自动激活（通过 onStartupFinished）！`);
    // 注册一个命令
    // 'demo.helloWorld' 是我们在 package.json 的 "contributes.commands" 中定义的命令 ID
    // 当用户在命令面板(Cmd+Shift+P)中执行 "Demo: Hello World" 时，这里的回调函数会被触发
    let disposable = vscode.commands.registerCommand('demo.helloWorld', () => {
        // 编写命令的具体逻辑
        // 这里我们调用 vscode.window.showInformationMessage API 在右下角弹出一个信息提示框
        vscode.window.showInformationMessage('Hello World from VS Code Plugin Demo! (在 Cursor 中运行)');
    });
    // context.subscriptions 是一个清理列表
    // 我们把注册的命令加入到这个列表中
    // 当插件被禁用或卸载时，VS Code 会自动清理这些资源，避免内存泄漏
    context.subscriptions.push(disposable);
}
// deactivate 函数在插件被停用时调用
// 通常用于清理定时器、关闭数据库连接等
// 对于简单插件，这里通常留空即可
function deactivate() {
    console.log('扩展 "vscode-plugin-demo" 已停用');
}
//# sourceMappingURL=extension.js.map