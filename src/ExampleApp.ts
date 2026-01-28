/** CSci-4611 Example Code
 * Copyright 2023+ Regents of the University of Minnesota
 * Please do not distribute beyond the CSci-4611 course
 */

import * as gfx from 'gophergfx'


export class ExampleApp extends gfx.GfxApp
{   
    private myRect: gfx.Mesh2;
 
    // --- Create the ExampleApp class ---
    constructor()
    {
        // initialize the base class gfx.GfxApp
        super();

    }


    // --- Initialize the graphics scene ---
    createScene(): void 
    {
        this.renderer.background = gfx.Color.BLUE;
        this.renderer.background = new gfx.Color(0.25, 0.0, 0.1);

        // Add a rectangle to the scene
        this.scene.add(gfx.Geometry2Factory.createCircle(1.0, 100));
        const rect = gfx.Geometry2Factory.createRect(0.5, 0.5);
        rect.material.color = gfx.Color.BLUE;
        rect.position = new gfx.Vector2(0.25,-0.25);
        rect.scale = new gfx.Vector2(2.0, 0.5);
        rect.rotation = 0.25;
        this.scene.add(rect);

        this.myRect = rect;
    
    }

    // --- Update is called once each frame by the main graphics loop ---
    update(deltaTime: number): void 
    {
        this.myRect.rotation += deltaTime;
    }

    onKeyDown(event: KeyboardEvent): void {
        console.log(event);
        const key = event.key;
        if (key == "ArrowRight") {
            this.myRect.position.x += 0.1;
        }
        if (key == "ArrowLeft") {
            this.myRect.position.x -= 0.1;
        }
    }

}
