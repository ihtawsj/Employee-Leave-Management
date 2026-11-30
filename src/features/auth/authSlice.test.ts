import reducer,{setRole} from './authSlice';
test('default user is employee',()=>expect(reducer(undefined,{type:'unknown'}).role).toBe('EMPLOYEE'));
test('switches to manager identity',()=>{const s=reducer(undefined,setRole('MANAGER'));expect(s.role).toBe('MANAGER');expect(s.name).toBe('Avinash Sharma');});
test('switches back to employee',()=>expect(reducer(undefined,setRole('EMPLOYEE')).id).toBe('emp-1'));