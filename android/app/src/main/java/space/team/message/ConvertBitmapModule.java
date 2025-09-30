package space.team.message;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffXfermode;
import android.graphics.Rect;
import android.graphics.RectF;
import android.util.Base64;
import android.util.Log;

import androidx.annotation.NonNull;

import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.net.MalformedURLException;
import java.net.URL;

public class ConvertBitmapModule extends ReactContextBaseJavaModule {
    ConvertBitmapModule(ReactApplicationContext context) {
        super(context);
    }

    private String convertBitmapToBase64 (Bitmap targetBitmap) {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();
        targetBitmap.compress(Bitmap.CompressFormat.JPEG, 100, byteArrayOutputStream);
        byte[] byteArray = byteArrayOutputStream .toByteArray();
        return Base64.encodeToString(byteArray, Base64.DEFAULT);
    }

    @ReactMethod(isBlockingSynchronousMethod = true)
    public String getRoundedShape(String __path) throws IOException {
        URL url = new URL(__path);

        Bitmap scaleBitmapImage = BitmapFactory.decodeStream(url.openConnection().getInputStream());
        float _width = scaleBitmapImage.getWidth();
        float _height = scaleBitmapImage.getHeight();

        float ratio = _height > 0.0 && _width > 0.0
                ?  _height/_width : 1;

        int width = 200;
        int height = Math.round(ratio * width);

        int targetWidth = 200;
        int targetHeight = 200;

        Bitmap targetBitmap = Bitmap.createBitmap(targetWidth,
                targetHeight,Bitmap.Config.ARGB_8888);

        Canvas canvas = new Canvas(targetBitmap);
        Path path = new Path();
        path.addCircle(((float) targetWidth - 1) / 2,
                ((float) targetHeight - 1) / 2,
                (Math.min(((float) targetWidth),
                        ((float) targetHeight)) / 2),
                Path.Direction.CCW);

        canvas.clipPath(path);

        int padding = 20;
        int centerTrans = Math.round(((float) height)/2 - ((float) targetWidth)/2);

        Bitmap sourceBitmap = scaleBitmapImage;
        canvas.drawBitmap(sourceBitmap,
                new Rect(
                    0,
                    0,
                    (int) Math.round(_width),
                    (int) Math.round(_height)
                ),
                new Rect(
                    padding,
                    ((int) (ratio * padding)) - centerTrans,
                    width - padding,
                    height - ((int) (ratio * padding)) - centerTrans
                ), null);

        return convertBitmapToBase64(targetBitmap);
    }

    @Override
    public String getName() {
        return "ConvertBitmapModule";
    }
}
