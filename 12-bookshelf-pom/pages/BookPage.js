class BookPage {
  constructor(page){this.page=page; for(const [key,id] of Object.entries({title:'book-title',author:'book-author',year:'book-year',loading:'loading',error:'error',content:'content',backLink:'back-link'})) this[key]=page.getByTestId(id);}
  async goto(id){await this.page.goto('/book.html?id='+id);}
}
module.exports={BookPage};
