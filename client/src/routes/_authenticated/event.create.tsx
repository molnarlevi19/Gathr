import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/event/create')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/event/create"!</div>;
}
