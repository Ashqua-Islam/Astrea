import { redirect } from 'next/navigation';

export default function Page() {
  // The application opens directly into the Citizen App splash screen.
  // The Command Center is a separate application for authorities and is not
  // accessible from the Citizen App.
  redirect('/citizen');
}
