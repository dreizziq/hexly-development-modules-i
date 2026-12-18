class BooksPage {
  constructor(page){this.page=page; for(const [key,id] of Object.entries({list:'books-list',items:'book-item',loading:'loading',error:'error',empty:'empty',addLink:'add-book-link'})) this[key]=page.getByTestId(id);}
  async goto(){await this.page.goto('/books.html');}
  itemByTitle(title){return this.items.filter({hasText:title});}
  async openBook(title){await this.itemByTitle(title).getByTestId('book-link').click();}
  async goToNewBook(){await this.addLink.click();}
}
module.exports={BooksPage};
