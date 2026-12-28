const {test}=require('node:test'); const assert=require('node:assert/strict'); const L=require('./logic.js');
test('sample validation and status totals',()=>{assert.ok(L.sample.every(L.valid));assert.deepEqual(L.kpis(L.sample,'2027-01-06'),{total:4,open:3,blocked:1,overdue:1});});
test('completed and due-today items are not overdue',()=>{assert.equal(L.overdue(L.sample[1],'2027-01-06'),false);assert.equal(L.overdue(L.sample[0],'2027-01-06'),false);});
test('search and status filters compose',()=>{assert.deepEqual(L.filtered(L.sample,'space','Blocked').map(t=>t.id),['T-003']);});
test('rejects invalid calendar date and invalid status',()=>{assert.equal(L.valid({...L.sample[0],due:'2027-02-30'}),false);assert.equal(L.valid({...L.sample[0],status:'Unknown'}),false);});
