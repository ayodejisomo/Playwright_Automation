import {test, expect } from '@playwright/test'

test('Assertions Demo', async ({page}) => {

    await page.goto('https://kitchen.applitools.com')

    await page.pause()

    //Check element present or not
    //await expect(page.getByRole('heading', { name: 'The Kitchen' })).toHaveCount(1)

    await expect.soft(page.locator('text=The Kitchen')).toHaveCount(1)
    await expect.soft(page.locator('text=The Kitchen')).toBeVisible()
    //await expect.soft(page.locator('text=The Kitchen')).toBeHidden()
    await expect.soft(page.locator('text=The Kitchen')).toBeEnabled()
    //await expect.soft(page.locator('text=The Kitchen')).toBeDisabled()

    await expect.soft(page.locator('text=The Kitchen')).toHaveAttribute('class', /.*css-dpmy2a/)

    await expect.soft(page.locator('text=The Kitchen')).toHaveClass(/.*css-dpmy2a/)

    await expect.soft(page.locator('text=The Kitchen')).toHaveClass('chakra-heading css-dpmy2a')

    await expect(page).toHaveURL('https://kitchen.applitools.com/')

    await expect(page).toHaveTitle(/.*Kitchen/)

    await expect(page).toHaveScreenshot()


})