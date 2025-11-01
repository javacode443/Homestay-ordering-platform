const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/cl26000159/client/index.html'
        }
    },
    getProjectName(){
        return {
            projectName: "踏雪阁民宿订购平台"
        } 
    }
}
export default config
