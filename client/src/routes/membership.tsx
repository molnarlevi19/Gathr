import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/membership')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/membership"!</div>;
}
