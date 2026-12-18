const {test,expect}=require('@playwright/test');
const t=(p,id)=>p.getByTestId(id);
async function add(p,title='Написать тесты',description='E2E',priority='high'){
  await t(p,'add-card-btn').click(); await t(p,'card-title-input').fill(title);
  await t(p,'card-description-input').fill(description); await t(p,'card-priority-input').selectOption(priority); await t(p,'save-btn').click();
}
test.beforeEach(async({page})=>{await page.goto('/');});
test('three columns',async({page:p})=>{await expect(p.getByRole('heading',{name:'Канбан-доска'})).toBeVisible(); for(const s of ['todo','in-progress','done']) await expect(t(p,'column-'+s)).toBeVisible();});
test('empty board',async({page:p})=>{for(const s of ['todo','in-progress','done']){await expect(t(p,'empty-'+s)).toBeVisible(); await expect(t(p,'count-'+s)).toHaveText('0');} await expect(t(p,'card')).toHaveCount(0);});
test('create card',async({page:p})=>{await add(p); await expect(t(p,'card-dialog')).not.toBeVisible(); await expect(t(p,'card-title')).toHaveText('Написать тесты'); await expect(t(p,'card-description')).toHaveText('E2E'); await expect(t(p,'card-priority')).toHaveText('Высокий'); await expect(t(p,'count-todo')).toHaveText('1');});
test('title required',async({page:p})=>{await t(p,'add-card-btn').click(); await t(p,'save-btn').click(); await expect(t(p,'card-error')).toBeVisible();});
test('cancel',async({page:p})=>{await t(p,'add-card-btn').click(); await t(p,'card-title-input').fill('Discard'); await t(p,'cancel-btn').click(); await expect(t(p,'card')).toHaveCount(0);});
test('edit',async({page:p})=>{await add(p); await t(p,'edit-card').click(); await t(p,'card-title-input').fill('Updated'); await t(p,'save-btn').click(); await expect(t(p,'card-title')).toHaveText('Updated');});
test('delete',async({page:p})=>{await add(p); await t(p,'delete-card').click(); await expect(t(p,'card')).toHaveCount(0);});
test('clear all',async({page:p})=>{await add(p); await t(p,'clear-all').click(); await expect(t(p,'card')).toHaveCount(0);});
test('move forward',async({page:p})=>{await add(p); await t(p,'move-next').click(); await expect(t(p,'cards-in-progress').getByTestId('card')).toHaveCount(1);});
test('move backward',async({page:p})=>{await add(p); await t(p,'move-next').click(); await t(p,'move-prev').click(); await expect(t(p,'cards-todo').getByTestId('card')).toHaveCount(1);});
test('movement boundaries',async({page:p})=>{await add(p); await expect(t(p,'move-prev')).toHaveCount(0); await t(p,'move-next').click(); await t(p,'move-next').click(); await expect(t(p,'move-next')).toHaveCount(0);});
test('search title and description',async({page:p})=>{await add(p,'Alpha','needle'); await add(p,'Beta','other'); await t(p,'search').fill('needle'); await expect(t(p,'card-title')).toHaveText('Alpha');});
test('priority filter',async({page:p})=>{await add(p,'High','', 'high'); await add(p,'Low','', 'low'); await t(p,'filter-priority').selectOption('high'); await expect(t(p,'card-title')).toHaveText('High');});
