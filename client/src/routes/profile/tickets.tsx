import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/profile/tickets')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/profile/tickets"!</div>;
}
