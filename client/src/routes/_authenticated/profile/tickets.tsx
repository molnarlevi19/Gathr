import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/profile/tickets')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/profile/tickets"!</div>;
}
