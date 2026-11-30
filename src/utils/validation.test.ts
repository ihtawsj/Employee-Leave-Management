import { validateLeave, daysInclusive } from './validation';
import { workingDays, leaveDayCount } from './dates';
import type { LeaveRequest } from '../features/leave/leaveTypes';

const valid = { leaveType: 'Casual Leave' as const, startDate: '2026-12-01', endDate: '2026-12-02', reason: 'Personal' };

test('valid form returns no error', () => expect(validateLeave(valid)).toBeNull());
test('missing date is detected', () => expect(validateLeave({ ...valid, startDate: '' })).toBe('Please select both dates.'));
test('end before start is detected', () => expect(validateLeave({ ...valid, endDate: '2026-11-30' })).toMatch(/End date/));
test('empty reason is detected', () => expect(validateLeave({ ...valid, reason: '  ' })).toMatch(/reason/));
test('short reason is detected', () => expect(validateLeave({ ...valid, reason: 'Hi' })).toMatch(/detailed/));
test('inclusive days counts both ends', () => expect(daysInclusive('2026-12-01', '2026-12-03')).toBe(3));
test('past start date is rejected', () => expect(validateLeave(valid, { today: '2026-12-02' })).toMatch(/past/));
test('weekend-only range has no working days', () =>
  expect(validateLeave({ ...valid, startDate: '2026-12-05', endDate: '2026-12-06' })).toMatch(/working days/));
test('half day must be a single date', () =>
  expect(validateLeave({ ...valid, halfDay: true })).toMatch(/Half-day/));
test('balance limit is enforced', () =>
  expect(validateLeave(valid, { remaining: { casual: 1, sick: 6, earned: 12 } })).toMatch(/Only 1/));
test('overlap with pending request is blocked', () => {
  const requests: LeaveRequest[] = [{
    id: 'L-1', employeeId: 'emp-1', employeeName: 'Swathi', leaveType: 'Casual Leave',
    startDate: '2026-12-01', endDate: '2026-12-03', reason: 'Trip', status: 'PENDING'
  }];
  expect(validateLeave(valid, { requests, employeeId: 'emp-1' })).toMatch(/overlaps/);
});
test('working days skip the weekend', () => expect(workingDays('2026-12-04', '2026-12-07')).toBe(2));
test('half day counts as 0.5', () => expect(leaveDayCount('2026-12-01', '2026-12-01', true)).toBe(0.5));
