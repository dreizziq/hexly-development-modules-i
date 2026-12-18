const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./tests',use:{baseURL:'http://localhost:4175'},webServer:{command:'npm start',url:'http://localhost:4175/books.html',reuseExistingServer:!process.env.CI}});
