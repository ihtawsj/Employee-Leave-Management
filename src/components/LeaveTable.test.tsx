import {screen,fireEvent} from '@testing-library/react';import LeaveTable from './LeaveTable';import {renderWithStore} from '../test/testUtils';
test('shows employee own requests',()=>{renderWithStore(<LeaveTable/>);expect(screen.getByText('My leave requests')).toBeInTheDocument();expect(screen.getByText('Personal work')).toBeInTheDocument();});
test('search filters rows',()=>{renderWithStore(<LeaveTable manager/>);fireEvent.change(screen.getByLabelText('Search requests'),{target:{value:'Rahul'}});expect(screen.getAllByText('Rahul Nair').length).toBeGreaterThan(0);expect(screen.queryByText('Priya Menon')).not.toBeInTheDocument();});
test('status filter narrows requests',()=>{renderWithStore(<LeaveTable manager/>);fireEvent.change(screen.getByLabelText('Filter status'),{target:{value:'APPROVED'}});expect(screen.getByText('Not feeling well')).toBeInTheDocument();expect(screen.queryByText('Personal work')).not.toBeInTheDocument();});
test('manager approval button updates state',()=>{const {store}=renderWithStore(<LeaveTable manager/>);fireEvent.click(screen.getAllByText('Approve')[0]);expect(store.getState().leave.requests.find(r=>r.id==='L-1001')?.status).toBe('APPROVED');});
test('manager rejection button updates state',()=>{
  const {store}=renderWithStore(<LeaveTable manager/>);
  fireEvent.click(screen.getAllByText('Reject')[0]);
  fireEvent.change(screen.getByPlaceholderText('Reason for rejection'),{target:{value:'Coverage missing'}});
  fireEvent.click(screen.getByText('Confirm reject'));
  expect(store.getState().leave.requests.find(r=>r.id==='L-1001')?.status).toBe('REJECTED');
});
test('employee can cancel pending request',()=>{const {store}=renderWithStore(<LeaveTable/>);fireEvent.click(screen.getByText('Cancel'));expect(store.getState().leave.requests.find(r=>r.id==='L-1001')?.status).toBe('CANCELLED');});