/*
 * GitHub Raw Token Injector
 * 拦截 raw.githubusercontent.com 的请求，自动注入 Authorization 头
 * 用于 Loon MitM http-request 脚本
 */

const token = $argument.GH_TOKEN;

if (!token || token === "ghp_your_token_here") {
    // 没有配置 token，直接放行
    $done({});
} else {
    const headers = Object.assign({}, $request.headers);
    headers["Authorization"] = `token ${token}`;
    $done({ headers });
}
