const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./e2e',use:{baseURL:'http://localhost:4174'},webServer:{command:'npm start',url:'http://localhost:4174',env:{PORT:'4174',DB_FILE:'./data/e2e.sqlite'},reuseExistingServer:!process.env.CI}});
