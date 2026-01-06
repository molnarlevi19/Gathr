import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/fundraiser/create')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/fundraiser/create"!</div>;
}
