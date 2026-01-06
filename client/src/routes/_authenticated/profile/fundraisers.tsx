import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/profile/fundraisers')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/profile/fundraisers"!</div>;
}
