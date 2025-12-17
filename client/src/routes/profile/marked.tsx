import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/profile/marked')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/profile/marked"!</div>;
}
