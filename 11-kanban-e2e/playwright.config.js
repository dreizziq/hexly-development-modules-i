const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',use:{baseURL:'http://localhost:4173'},webServer:{command:'npm start',url:'http://localhost:4173',reuseExistingServer:!process.env.CI}});
