import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/fundraiser/')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/fundraiser/"!</div>;
}
