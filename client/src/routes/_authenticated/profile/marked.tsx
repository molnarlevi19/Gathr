import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/profile/marked')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/profile/marked"!</div>;
}
