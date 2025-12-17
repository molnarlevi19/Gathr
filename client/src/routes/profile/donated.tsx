import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/profile/donated')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/profile/donated"!</div>;
}
