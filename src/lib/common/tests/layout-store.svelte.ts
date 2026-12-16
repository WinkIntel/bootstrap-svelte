export class LayoutStore {
    gridColumns = $state(16);
    name = $state('wide');
    gridBreakpoints = $derived({ phone: 0, [this.name]: 940 });
}
