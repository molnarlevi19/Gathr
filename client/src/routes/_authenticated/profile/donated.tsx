import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/profile/donated')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/profile/donated"!</div>;
}
