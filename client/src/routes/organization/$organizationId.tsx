import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/organization/$organizationId')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/organization/$organizationId"!</div>;
}
