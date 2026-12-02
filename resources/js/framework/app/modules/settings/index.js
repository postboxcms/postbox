import React from "react";
import { Card, Frame } from "@ui/components/layout/Frame";
import Body from "./components/Body";

const Settings = (props) => {
    return (
        <Frame>
            <Card xs={12} className="!bg-transparent !shadow-none">
                <Body {...props} />
            </Card>
        </Frame>
    );
}

export default Settings;