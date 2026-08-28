import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { StudentRegister } from '@/components/student-register';

jest.mock('axios');
const mockedAxios = axios;

test('faculty advisor dropdown includes no-faculty option', async () => {
  mockedAxios.get.mockResolvedValueOnce({ data: [{ _id: '1', name: 'Faculty One', email: 'faculty1@aims.com' }] });
  render(<StudentRegister />);

  await waitFor(() => expect(screen.getByText(/No faculty \(as of now\)/i)).toBeInTheDocument());
});
