import {runSaga} from 'redux-saga';import {fetchLeaves,fetchLeavesSuccess,fetchLeavesFailure,submitLeave,submitLeaveSuccess,submitLeaveFailure} from './leaveSlice';import {leaveSaga} from './leaveSaga';
test('Saga watchers are iterable',()=>{const iterator=leaveSaga();expect(iterator.next().value).toBeDefined();});
test('fetch success action is available',()=>expect(fetchLeavesSuccess([]).type).toContain('fetchLeavesSuccess'));
test('fetch failure action carries error',()=>expect(fetchLeavesFailure('bad').payload).toBe('bad'));
test('submit success payload status',()=>expect(submitLeaveSuccess({id:'1',employeeId:'e',employeeName:'N',leaveType:'Sick Leave',startDate:'2026-12-01',endDate:'2026-12-01',reason:'x',status:'PENDING'}).payload.status).toBe('PENDING'));
test('submit failure action contains message',()=>expect(submitLeaveFailure('network').payload).toBe('network'));
test('fetch request action starts watcher target',()=>expect(fetchLeaves().type).toContain('fetchLeaves'));
const payload={employeeId:'emp-1',employeeName:'Swathi',leaveType:'Casual Leave' as const,startDate:'2026-12-01',endDate:'2026-12-02',reason:'Personal work'};
test('submit request action includes payload',()=>expect(submitLeave(payload).payload).toEqual(payload));