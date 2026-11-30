import {mockSubmitLeave,mockFetchLeaves} from './leaveService';
const payload={employeeId:'emp-1',employeeName:'Swathi',leaveType:'Casual Leave' as const,startDate:'2026-12-01',endDate:'2026-12-01',reason:'Test'};
test('mock service creates pending request with generated id',async()=>{const r=await mockSubmitLeave(payload);expect(r.status).toBe('PENDING');expect(r.id).toMatch(/^L-/);});
test('mock fetch returns supplied list',async()=>{const r=await mockFetchLeaves([]);expect(r).toEqual([]);});