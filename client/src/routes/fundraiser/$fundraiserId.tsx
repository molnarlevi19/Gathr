import {createFileRoute} from '@tanstack/react-router';

export const Route = createFileRoute('/fundraiser/$fundraiserId')({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/fundraiser/$fundraiserId"!</div>;
}
