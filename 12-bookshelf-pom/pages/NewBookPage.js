class NewBookPage {
  constructor(page){this.page=page; for(const [key,id] of Object.entries({title:'title-input',author:'author-input',year:'year-input',submit:'submit-btn',error:'error'})) this[key]=page.getByTestId(id);}
  async goto(){await this.page.goto('/new-book.html');}
  async fill(data){for(const key of ['title','author','year']) if(data[key]!==undefined) await this[key].fill(String(data[key]));}
  async submitForm(){await this.submit.click();}
}
module.exports={NewBookPage};
