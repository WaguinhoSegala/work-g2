import { GUI } from 'dat.gui';
import * as THREE from 'three';

class GuiControls {
    constructor(datGui) {
        this.datGui = new GUI();
    }

    addSceneFolder(cena3D) {
        const sceneFolder = this.datGui.addFolder("Scene");

        const sceneObjectsFolder = sceneFolder.addFolder("Scene Objects");
        //console.log(cena3D.children);
        // traverse cena3D objects
        for (const child of cena3D.children) {            
            
            if (child.isGroup) {
                this.#getSceneObjectsFromGroup(child, sceneObjectsFolder);
            } else {
                if (child.constructor.name.endsWith("LightHelper")) return;

                sceneObjectsFolder.add(child, "visible").name(child.type);
            }
        }

        sceneObjectsFolder.open();
        sceneFolder.open();

        return sceneFolder;
    }

    #getSceneObjectsFromGroup(groupObject, parentFolder) {
        if (groupObject.children.length == 0) return;

        let groupFolder = parentFolder;
        if (groupObject.children.length > 1) {
            groupFolder = parentFolder.addFolder(groupObject.type + " " + groupObject.id);
        }

        for (const child of groupObject.children) {
            if (
                child.constructor.name.endsWith("LightHelper") || 
                child.constructor.name.endsWith("Light")
            ) return;
            
            groupFolder.add(child, "visible").name(child.name + "|" + child.type);    
            console.log("Adicionado => " + child.name + "|" + child.type);
            if (child.children.length > 0) {                            
                this.#getSceneObjectsFromGroup(child, groupFolder);
            }
        }

    }

    addCameraFolder(camPrincipal, orbitControls) {
        const initialCameraProperties = {
            position: camPrincipal.position.clone(),
            fov: camPrincipal.fov,
            aspect: camPrincipal.aspect,
            near: camPrincipal.near,
            far: camPrincipal.far
        };

        const cameraFolder = this.datGui.addFolder("Camera");
        cameraFolder.add(camPrincipal.position, "x", -10, 10);
        cameraFolder.add(camPrincipal.position, "y", -10, 10);
        cameraFolder.add(camPrincipal.position, "z", -10, 10);
        cameraFolder.add(camPrincipal, "fov", 0, 180, 0.01).onChange(() => {
            camPrincipal.updateProjectionMatrix();
        });
        cameraFolder.add(camPrincipal, "aspect", 0.00001, 10).onChange(() => {
            camPrincipal.updateProjectionMatrix();
        });
        cameraFolder.add(camPrincipal, "near", 0.01, 20).onChange(() => {
            camPrincipal.updateProjectionMatrix();
        });
        cameraFolder.add(camPrincipal, "far", 0.01, 100).onChange(() => {
            camPrincipal.updateProjectionMatrix();
        });

        let datGui = this.datGui;
        const controls = {
            resetCamera: function () {
                camPrincipal.position.copy(initialCameraProperties.position);
                camPrincipal.fov = initialCameraProperties.fov;
                camPrincipal.aspect = initialCameraProperties.aspect;
                camPrincipal.lookAt(0, 0, 0);
                orbitControls.reset();
                datGui.updateDisplay();
            },
        };

        cameraFolder.add(controls, 'resetCamera').name('Resetar Camera');

        cameraFolder.open();

        return cameraFolder;
    }

    addLightFolder(light, helper = null) {
        const initialLightPosition = light.position.clone();
        let lightLabel = "Lights";

        const lightFolder = (this.datGui.__folders[lightLabel] === undefined) ? this.datGui.addFolder(lightLabel) : this.datGui.__folders[lightLabel];

        const innerFolder = this.#getLightInnerFolder(light, lightFolder);

        // Common light properties
        innerFolder.add(light, "visible");
        innerFolder.add(light, "intensity", 0, 1, 0.1);

        const colorSettings = {
            color: light.color.getHex(),
        };

        innerFolder.
            addColor(colorSettings, "color")
            .onChange((value) => {
                light.color.set(value);
            });

        if (!(light instanceof THREE.AmbientLight)) {
            innerFolder.add(light.position, "x", -10, 10);
            innerFolder.add(light.position, "y", -10, 10);
            innerFolder.add(light.position, "z", -10, 10);
            const controls = {
                resetLight: function () {
                    light.position.copy(initialLightPosition);
                }
            };

            innerFolder.add(controls, 'resetLight').name('Resetar Luz');
        }

        // Specific light properties
        if (light instanceof THREE.DirectionalLight || light instanceof THREE.SpotLight) {
            innerFolder.add(light, "castShadow");
        }

        // Helper properties
        this.#createLightHelperFolder(helper, innerFolder);

        lightFolder.open();
        innerFolder.open();

        return lightFolder;
    }

    #getLightInnerFolder(light, lightFolder) {
        if (light instanceof THREE.AmbientLight) {
            return lightFolder.addFolder("Ambient Light");

        } else if (light instanceof THREE.DirectionalLight) {
            return lightFolder.addFolder("Directional Light");

        } else if (light instanceof THREE.PointLight) {
            return lightFolder.addFolder("Point Light");

        } else if (light instanceof THREE.SpotLight) {
            return lightFolder.addFolder("Spot Light");
        }
    }

    #createLightHelperFolder(helper, innerFolder) {
        if (helper) {
            const helperFolder = innerFolder.addFolder(helper.constructor.name);
            helperFolder.add(helper, 'visible');

            if (helper.light instanceof THREE.DirectionalLight) {
                helperFolder.add(helper.lightPlane, 'visible').name('lightPlane');

            } else if (helper.light instanceof THREE.SpotLight) {
                helperFolder.add(helper.cone, 'visible').name('cone');

            }

            helperFolder.open();
        }
    }
}



export { GuiControls };
