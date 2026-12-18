const json=(route,status,body)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(body)});
const mockBooksList=(p,books)=>p.route('**/api/books',r=>json(r,200,books));
const mockBooksListError=(p,status)=>p.route('**/api/books',r=>json(r,status,{error:'failure'}));
const mockBook=(p,book)=>p.route('**/api/books/*',r=>json(r,200,book));
const mockCreateBookSuccess=(p,book)=>p.route('**/api/books',r=>r.request().method()==='POST'?json(r,201,book):json(r,200,[]));
module.exports={mockBooksList,mockBooksListError,mockBook,mockCreateBookSuccess};
