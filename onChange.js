function onChange(control, oldValue, newValue, isLoading) {
    if (isLoading) return;

    if (newValue == 'network') {
        g_form.setValue('impact', '1');   // verify choice value
        g_form.setValue('urgency', '1');  // verify choice value
    }
}
